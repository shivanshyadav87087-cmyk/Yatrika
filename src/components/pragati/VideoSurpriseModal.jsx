import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, X, Sparkles, Heart, Play, Upload, Link, Trash2, CheckCircle2, Film, Loader2 } from 'lucide-react';
import { CONFIG } from './data';
import { saveVideoBlob, getSavedVideoBlob, removeSavedVideoBlob } from './videoStorage';

function getYouTubeEmbedUrl(url) {
  if (!url) return '';
  if (url.includes('youtube.com/embed/')) return url;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|shorts\/))([\w-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0` : url;
}

function isYouTubeUrl(url) {
  if (!url) return false;
  return url.includes('youtube.com') || url.includes('youtu.be');
}

function getGoogleDriveEmbedUrl(url) {
  if (!url) return '';
  if (url.includes('/preview')) return url;
  const match = url.match(/\/file\/d\/([^\/]+)/);
  if (match && match[1]) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }
  return url;
}

function isGoogleDriveUrl(url) {
  if (!url) return false;
  return url.includes('drive.google.com');
}

export default function VideoSurpriseModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [customVideoUrl, setCustomVideoUrl] = useState(null);
  const [customWebUrl, setCustomWebUrl] = useState(() => {
    try {
      return localStorage.getItem('pragati_video_web_url') || localStorage.getItem('pragati_video_data_url') || '';
    } catch {
      return '';
    }
  });
  const [isUploading, setIsUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [webUrlInput, setWebUrlInput] = useState('');

  const cardFileInputRef = useRef(null);
  const modalFileInputRef = useRef(null);

  // Load persistent video from IndexedDB & localStorage on mount
  useEffect(() => {
    let createdBlobUrl = null;
    async function loadStoredVideo() {
      try {
        const blob = await getSavedVideoBlob();
        if (blob) {
          createdBlobUrl = URL.createObjectURL(blob);
          setCustomVideoUrl(createdBlobUrl);
          return;
        }
      } catch (err) {
        console.error('IndexedDB load error:', err);
      }

      // Fallback to Data URL in localStorage if available
      try {
        const storedDataUrl = localStorage.getItem('pragati_video_data_url');
        if (storedDataUrl) {
          setCustomWebUrl(storedDataUrl);
        }
      } catch (err) {
        console.error(err);
      }
    }
    loadStoredVideo();
    return () => {
      if (createdBlobUrl) URL.revokeObjectURL(createdBlobUrl);
    };
  }, []);

  // Handle local video file upload (Saved for all time!)
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setStatusMessage('Saving video to memory... ⏳');

    try {
      // 1. Create immediate Object URL for instant playback
      if (customVideoUrl && customVideoUrl.startsWith('blob:')) {
        URL.revokeObjectURL(customVideoUrl);
      }
      const newBlobUrl = URL.createObjectURL(file);
      setCustomVideoUrl(newBlobUrl);

      // 2. Save in IndexedDB
      await saveVideoBlob(file);

      // 3. Save as Data URL in localStorage for small/medium videos as backup
      if (file.size < 35 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = (evt) => {
          try {
            if (evt.target?.result) {
              localStorage.setItem('pragati_video_data_url', evt.target.result);
            }
          } catch (e) {
            console.warn('LocalStorage data URL storage skipped (file too large for localStorage quota).');
          }
        };
        reader.readAsDataURL(file);
      }

      setStatusMessage('Video saved & set for all time! 💖');
      setTimeout(() => setStatusMessage(''), 4500);
    } catch (err) {
      console.error('Upload error:', err);
      setStatusMessage('Error uploading video file.');
    } finally {
      setIsUploading(false);
    }
  };

  // Handle Web Video Link Save
  const handleUrlSave = (e) => {
    e.preventDefault();
    const trimmed = webUrlInput.trim();
    if (trimmed) {
      try {
        localStorage.setItem('pragati_video_web_url', trimmed);
        setCustomWebUrl(trimmed);
        setStatusMessage('Web Video link saved for all time! 🌐💖');
        setShowUrlInput(false);
        setWebUrlInput('');
        setTimeout(() => setStatusMessage(''), 4000);
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Handle Video Reset to Default
  const handleResetVideo = async (e) => {
    if (e) e.stopPropagation();
    await removeSavedVideoBlob();
    try {
      localStorage.removeItem('pragati_video_web_url');
      localStorage.removeItem('pragati_video_data_url');
    } catch (e) {
      console.error(e);
    }
    if (customVideoUrl && customVideoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(customVideoUrl);
    }
    setCustomVideoUrl(null);
    setCustomWebUrl('');
    setStatusMessage('Video reset to default.');
    setTimeout(() => setStatusMessage(''), 3000);
  };

  // Compute active video source (Uploaded blob -> Saved Data/Web URL -> Default config)
  const activeVideoSrc = customVideoUrl || customWebUrl || CONFIG.VIDEO_SRC;
  const hasCustomVideo = Boolean(customVideoUrl || customWebUrl);

  const triggerFilePick = () => {
    if (modalFileInputRef.current) {
      modalFileInputRef.current.click();
    } else if (cardFileInputRef.current) {
      cardFileInputRef.current.click();
    }
  };

  return (
    <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-pink-500/50 shadow-2xl space-y-5 text-center">
      
      {/* Hidden File Input for Outer Card */}
      <input
        type="file"
        ref={cardFileInputRef}
        onChange={handleFileUpload}
        accept="video/*"
        className="hidden"
      />

      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/40 text-pink-300 text-xs font-mono font-bold uppercase">
          <Video className="w-4 h-4 text-pink-400" />
          <span>Video Memory Surprise 🎬</span>
        </div>
        <h3 className="text-2xl font-serif font-black text-white">A Little Cinematic Gift</h3>
      </div>

      {/* Main Preview Card */}
      <div className="relative group">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsOpen(true)}
          className="p-8 rounded-3xl bg-gradient-to-br from-pink-950 via-slate-900 to-rose-950 border-2 border-pink-400/70 shadow-2xl flex flex-col items-center justify-center gap-3 cursor-pointer relative overflow-hidden"
        >
          <div className="w-16 h-16 rounded-full bg-pink-500 text-white flex items-center justify-center shadow-lg shadow-pink-500/40 group-hover:scale-110 transition-transform">
            <Play className="w-8 h-8 fill-white ml-1" />
          </div>

          <div className="space-y-1 text-center">
            <h4 className="text-lg font-serif font-bold text-pink-200">
              🎁 Special Cinematic Surprise Video is Ready! 🎬
            </h4>
            
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-300 bg-emerald-950/80 border border-emerald-500/50 px-3 py-1 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Saved For All Time 💖</span>
            </span>
          </div>

          <span className="text-xs font-mono text-pink-400 font-bold bg-pink-950 px-4 py-1.5 rounded-full border border-pink-800 uppercase tracking-widest flex items-center gap-1.5 shadow">
            <Film className="w-4 h-4 text-pink-300" />
            <span>Tap To Open Video 🎬</span>
          </span>
        </motion.div>
      </div>

      {/* Fullscreen Cinematic Experience Modal */}
      {isOpen && createPortal(
        <AnimatePresence>
          <div
            className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsOpen(false);
            }}
          >
            {/* Hidden File Input inside Portal DOM */}
            <input
              type="file"
              ref={modalFileInputRef}
              onChange={handleFileUpload}
              accept="video/*"
              className="hidden"
            />

            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              className="bg-slate-900/95 border-2 border-pink-500 p-6 sm:p-8 rounded-3xl text-center shadow-2xl space-y-5 max-w-2xl w-full max-h-[85vh] sm:max-h-[90vh] my-auto overflow-y-auto relative backdrop-blur-xl z-[100000]"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase text-pink-400 bg-pink-950 px-3 py-1 rounded-full border border-pink-800">
                  VIDEO SURPRISE FOR PRAGATI 🎬
                </span>
                <h3 className="text-2xl font-serif font-black text-white">Special Video Corner ❤️</h3>
              </div>

              {/* Video Frame Container */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-pink-400/80 bg-black aspect-video flex items-center justify-center shadow-2xl">
                {isGoogleDriveUrl(activeVideoSrc) ? (
                  <iframe
                    className="w-full h-full border-none"
                    src={getGoogleDriveEmbedUrl(activeVideoSrc)}
                    title="Special Video Surprise"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                ) : isYouTubeUrl(activeVideoSrc) ? (
                  <iframe
                    className="w-full h-full border-none"
                    src={getYouTubeEmbedUrl(activeVideoSrc)}
                    title="Special Video Surprise"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    key={activeVideoSrc}
                    controls
                    autoPlay
                    playsInline
                    src={activeVideoSrc}
                    onEnded={() => setVideoEnded(true)}
                    className="w-full h-full object-contain"
                  />
                )}
              </div>

              {/* Post Video Reveal Message */}
              {videoEnded && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-2xl bg-pink-950/80 border border-pink-500/50 space-y-3"
                >
                  <p className="text-sm font-serif font-bold text-pink-200 italic">
                    "Okay… that smile deserved its own little corner here. ❤️"
                  </p>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-mono text-xs font-bold cursor-pointer hover:scale-105 transition-transform"
                  >
                    Continue →
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}


