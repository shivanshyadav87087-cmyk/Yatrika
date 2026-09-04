import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, X, Sparkles, Heart, Play, Upload, Link, Trash2, CheckCircle2, Film, Loader2 } from 'lucide-react';
import { CONFIG } from './data';
import { saveVideoBlob, getSavedVideoBlob, removeSavedVideoBlob } from './videoStorage';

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
              🎁 {hasCustomVideo ? "Your Special Saved Video is Ready! 🎬" : '"There’s a little surprise waiting for you..."'}
            </h4>
            
            {hasCustomVideo && (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-300 bg-emerald-950/80 border border-emerald-500/50 px-3 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Saved For All Time 💖</span>
              </span>
            )}
          </div>

          <span className="text-xs font-mono text-pink-400 font-bold bg-pink-950 px-4 py-1.5 rounded-full border border-pink-800 uppercase tracking-widest flex items-center gap-1.5 shadow">
            <Film className="w-4 h-4 text-pink-300" />
            <span>Tap To Open Video 🎬</span>
          </span>
        </motion.div>

        {/* Quick Upload Action Buttons below preview card */}
        <div className="pt-4 flex items-center justify-center gap-2 flex-wrap text-xs font-mono">
          <button
            onClick={(e) => {
              e.stopPropagation();
              triggerFilePick();
            }}
            disabled={isUploading}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold shadow-lg cursor-pointer transition-all flex items-center gap-2 active:scale-95 border border-pink-400/40"
          >
            {isUploading ? <Loader2 className="w-4 h-4 animate-spin text-white" /> : <Upload className="w-4 h-4 text-amber-200" />}
            <span>{isUploading ? 'Uploading Video...' : '📹 UPLOAD VIDEO FILE'}</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowUrlInput(!showUrlInput);
            }}
            className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-pink-300 font-bold shadow-md cursor-pointer transition-all flex items-center gap-1.5 border border-pink-500/30"
          >
            <Link className="w-4 h-4 text-pink-400" />
            <span>Paste Link</span>
          </button>

          {hasCustomVideo && (
            <button
              onClick={handleResetVideo}
              className="px-3.5 py-2.5 rounded-2xl bg-rose-950/80 hover:bg-rose-900 text-rose-300 font-bold shadow-md cursor-pointer transition-all flex items-center gap-1.5 border border-rose-500/40"
              title="Reset to default video"
            >
              <Trash2 className="w-4 h-4 text-rose-400" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Status Message */}
        {statusMessage && (
          <p className="text-xs font-mono font-bold text-pink-300 pt-2 animate-bounce">{statusMessage}</p>
        )}

        {/* Web URL Drawer Form */}
        {showUrlInput && (
          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleUrlSave}
            className="mt-3 p-4 bg-slate-950 rounded-2xl border border-pink-500/40 flex items-center gap-2 max-w-lg mx-auto"
          >
            <input
              type="url"
              value={webUrlInput}
              onChange={(e) => setWebUrlInput(e.target.value)}
              placeholder="Paste direct MP4 or video URL (e.g. https://...)"
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-pink-400 font-mono"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-mono text-xs font-bold shadow cursor-pointer"
            >
              Save Link
            </button>
          </motion.form>
        )}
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
                <video
                  key={activeVideoSrc}
                  controls
                  autoPlay
                  src={activeVideoSrc}
                  onEnded={() => setVideoEnded(true)}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const fallback = e.target.nextElementSibling;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />

                {/* Interactive Upload Box inside Video Frame */}
                <div
                  onClick={() => modalFileInputRef.current?.click()}
                  className="hidden flex-col items-center justify-center p-6 text-center space-y-4 bg-gradient-to-br from-pink-950 via-slate-950 to-slate-900 w-full h-full cursor-pointer hover:bg-slate-950/90 transition-all border-2 border-dashed border-pink-500/40 rounded-2xl"
                >
                  <div className="w-16 h-16 rounded-full bg-pink-600/30 border-2 border-pink-400 text-pink-300 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-pink-500/20">
                    <Upload className="w-8 h-8 text-pink-300 animate-bounce" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-lg font-serif font-bold text-pink-200">
                      Upload Your Video Here 🎬
                    </h4>
                    <p className="text-xs font-mono text-pink-300">
                      Tap anywhere inside this box to select your video file!
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      modalFileInputRef.current?.click();
                    }}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:from-pink-400 hover:to-amber-400 text-white font-mono text-xs font-bold shadow-xl cursor-pointer transition-transform active:scale-95 flex items-center gap-2 border border-pink-300/40"
                  >
                    <Upload className="w-4 h-4 text-white" />
                    <span>CHOOSE & UPLOAD VIDEO FILE 📹</span>
                  </button>
                </div>
              </div>

              {/* Modal Upload & Management Control Bar */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-4 rounded-2xl border border-pink-500/30 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-pink-300 font-bold">Video Status:</span>
                  <span className="text-slate-300 italic">
                    {hasCustomVideo ? 'Custom Video Saved 💖' : 'No custom video yet'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => modalFileInputRef.current?.click()}
                    disabled={isUploading}
                    className="px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold shadow cursor-pointer transition-all flex items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Video 📹</span>
                  </button>

                  {hasCustomVideo && (
                    <button
                      onClick={handleResetVideo}
                      className="px-3 py-2 rounded-xl bg-rose-950 text-rose-300 hover:bg-rose-900 border border-rose-500/40 font-bold shadow cursor-pointer transition-all flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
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


