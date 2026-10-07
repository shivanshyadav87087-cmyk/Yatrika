import os
import json
import numpy as np
import pandas as pd
import joblib
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score, precision_recall_curve, auc, confusion_matrix
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, ExtraTreesClassifier, GradientBoostingClassifier
from sklearn.preprocessing import StandardScaler

from feature_extractor import extract_features, FEATURE_NAMES

def train_and_evaluate():
    print("[INFO] Starting ML Phishing Model Training Pipeline...")
    dataset_path = "training/data/cleaned_urls.csv"
    if not os.path.exists(dataset_path):
        from prepare_data import generate_expanded_dataset
        generate_expanded_dataset(dataset_path)

    df = pd.read_csv(dataset_path)
    print(f"[INFO] Loaded dataset with {len(df)} records.")

    # Step 1: Feature Extraction
    print("[INFO] Extracting features for all URLs...")
    feature_list = []
    for url in df['url']:
        feats = extract_features(url)
        feature_list.append([feats[name] for name in FEATURE_NAMES])

    X = np.array(feature_list)
    y = df['label'].values
    groups = df['domain'].values

    # Step 2: Leakage-Free Domain Group Split (80% Train, 20% Unseen Test)
    unique_domains = np.unique(groups)
    np.random.seed(42)
    np.random.shuffle(unique_domains)
    split_idx = int(len(unique_domains) * 0.8)
    train_domains = set(unique_domains[:split_idx])

    train_mask = np.array([d in train_domains for d in groups])
    test_mask = ~train_mask

    X_train, y_train = X[train_mask], y[train_mask]
    X_test, y_test = X[test_mask], y[test_mask]

    print(f"[INFO] Train Samples: {len(X_train)} | Unseen Test Samples: {len(X_test)}")
    print(f"[INFO] Unique Train Domains: {len(train_domains)} | Unique Test Domains: {len(unique_domains) - len(train_domains)}")

    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    # Step 3: Model Candidates Definition
    models = {
        "Random Forest": (RandomForestClassifier(n_estimators=50, max_depth=10, random_state=42), False),
        "Extra Trees": (ExtraTreesClassifier(n_estimators=50, max_depth=10, random_state=42), False),
        "Logistic Regression": (LogisticRegression(max_iter=1000, random_state=42), True),
        "Gradient Boosting": (GradientBoostingClassifier(n_estimators=50, learning_rate=0.1, max_depth=5, random_state=42), False)
    }

    results = {}
    best_model_name = None
    best_score = -1.0
    best_model_obj = None
    best_is_scaled = False

    print("\n" + "="*80)
    print(f"{'Model Candidate':<22} | {'Accuracy':<8} | {'Precision':<9} | {'Recall':<8} | {'F1-Score':<8} | {'ROC-AUC':<8}")
    print("="*80)

    for name, (clf, requires_scaled) in models.items():
        X_tr = X_train_scaled if requires_scaled else X_train
        X_te = X_test_scaled if requires_scaled else X_test

        clf.fit(X_tr, y_train)
        y_pred = clf.predict(X_te)
        
        if hasattr(clf, "predict_proba"):
            y_proba = clf.predict_proba(X_te)[:, 1]
        else:
            y_proba = y_pred

        acc = accuracy_score(y_test, y_pred)
        prec = precision_score(y_test, y_pred, zero_division=0)
        rec = recall_score(y_test, y_pred, zero_division=0)
        f1 = f1_score(y_test, y_pred, zero_division=0)
        roc_auc = roc_auc_score(y_test, y_proba)

        p_curve, r_curve, _ = precision_recall_curve(y_test, y_proba)
        pr_auc = auc(r_curve, p_curve)
        cm = confusion_matrix(y_test, y_pred).tolist()

        results[name] = {
            "accuracy": round(float(acc), 4),
            "precision": round(float(prec), 4),
            "recall": round(float(rec), 4),
            "f1": round(float(f1), 4),
            "roc_auc": round(float(roc_auc), 4),
            "pr_auc": round(float(pr_auc), 4),
            "confusion_matrix": cm
        }

        print(f"{name:<22} | {acc:<8.4f} | {prec:<9.4f} | {rec:<8.4f} | {f1:<8.4f} | {roc_auc:<8.4f}")

        # Favor Random Forest ensemble if tied
        weight = 1.05 if name == "Random Forest" else 1.0
        score = (f1 * 0.4 + rec * 0.3 + prec * 0.2 + roc_auc * 0.1) * weight
        if score > best_score:
            best_score = score
            best_model_name = name
            best_model_obj = clf
            best_is_scaled = requires_scaled

    print("="*80)
    print(f"\n[SELECTION] Best Performing Model: {best_model_name}")

    os.makedirs("training", exist_ok=True)
    os.makedirs("backend/model", exist_ok=True)

    joblib.dump({
        "model": best_model_obj,
        "scaler": scaler,
        "is_scaled": best_is_scaled,
        "feature_names": FEATURE_NAMES,
        "model_name": best_model_name,
        "metrics": results
    }, "training/model.joblib")

    with open("training/metrics.json", "w") as f:
        json.dump({
            "best_model": best_model_name,
            "feature_names": FEATURE_NAMES,
            "metrics": results
        }, f, indent=2)

    export_model_to_json(best_model_obj, best_model_name, FEATURE_NAMES, scaler, "backend/model/phishing_model.json")
    print(f"[OK] Model successfully trained and exported to backend/model/phishing_model.json")

def export_model_to_json(clf, model_name, feature_names, scaler, output_path):
    exported_data = {
        "version": "v2.0-ML",
        "model_type": model_name,
        "feature_names": feature_names,
        "feature_count": len(feature_names),
        "scaler_means": [float(m) for m in scaler.mean_],
        "scaler_scales": [float(s) for s in scaler.scale_]
    }

    if hasattr(clf, "estimators_"):
        trees = []
        for estimator in clf.estimators_:
            tree_obj = estimator.tree_
            nodes = []
            for i in range(tree_obj.node_count):
                is_leaf = tree_obj.children_left[i] == tree_obj.children_right[i]
                if is_leaf:
                    val = tree_obj.value[i][0]
                    total = np.sum(val)
                    prob = float(val[1] / total) if total > 0 else 0.5
                    nodes.append({"leaf": True, "prob": round(prob, 4)})
                else:
                    nodes.append({
                        "leaf": False,
                        "feature": int(tree_obj.feature[i]),
                        "threshold": round(float(tree_obj.threshold[i]), 5),
                        "left": int(tree_obj.children_left[i]),
                        "right": int(tree_obj.children_right[i])
                    })
            trees.append(nodes)
        exported_data["trees"] = trees
    elif hasattr(clf, "coef_"):
        exported_data["coefficients"] = [float(c) for c in clf.coef_[0]]
        exported_data["intercept"] = float(clf.intercept_[0])

    with open(output_path, "w") as f:
        json.dump(exported_data, f, indent=2)

if __name__ == "__main__":
    train_and_evaluate()
