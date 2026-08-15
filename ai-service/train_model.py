# RELIEFOPS - Machine Learning Model Training Pipeline
# RandomForestClassifier Disaster Severity Model

import os
import json
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix
import joblib

def train_severity_model():
    dataset_path = os.path.join(os.path.dirname(__file__), "dataset", "disaster_severity_dataset.csv")
    models_dir = os.path.join(os.path.dirname(__file__), "models")
    metrics_path = os.path.join(os.path.dirname(__file__), "model_metrics.json")
    
    os.makedirs(models_dir, exist_ok=True)
    
    print(f"Loading dataset from: {dataset_path}")
    df = pd.read_csv(dataset_path)
    
    feature_cols = ["disaster_type", "affected_population", "rainfall_24h_mm", "terrain_slope_deg", "river_water_level_m"]
    target_col = "severity"
    
    X = df[feature_cols]
    y = df[target_col]
    
    # Preprocessor (One-Hot Encoding for disaster_type)
    preprocessor = ColumnTransformer(
        transformers=[
            ("cat", OneHotEncoder(handle_unknown="ignore", sparse_output=False), ["disaster_type"])
        ],
        remainder="passthrough"
    )
    
    # 80/20 Train/Test Split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )
    
    # Transform features
    X_train_trans = preprocessor.fit_transform(X_train)
    X_test_trans = preprocessor.transform(X_test)
    
    # Train Random Forest Classifier
    clf = RandomForestClassifier(
        n_estimators=200,
        random_state=42,
        class_weight="balanced"
    )
    
    clf.fit(X_train_trans, y_train)
    
    # Model Evaluation
    y_pred = clf.predict(X_test_trans)
    
    acc = float(accuracy_score(y_test, y_pred))
    prec = float(precision_score(y_test, y_pred, average="weighted"))
    rec = float(recall_score(y_test, y_pred, average="weighted"))
    f1 = float(f1_score(y_test, y_pred, average="weighted"))
    cm = confusion_matrix(y_test, y_pred).tolist()
    
    metrics = {
        "model": "RandomForestClassifier",
        "n_estimators": 200,
        "dataset_records": len(df),
        "train_records": len(X_train),
        "test_records": len(X_test),
        "accuracy": round(acc, 4),
        "precision": round(prec, 4),
        "recall": round(rec, 4),
        "f1_score": round(f1, 4),
        "classes": [str(c) for c in clf.classes_],
        "confusion_matrix": cm,
        "trained_at": "2026-08-15T08:37:45Z"
    }
    
    model_path = os.path.join(models_dir, "severity_model.pkl")
    preprocessor_path = os.path.join(models_dir, "preprocessor.pkl")
    
    joblib.dump(clf, model_path)
    joblib.dump(preprocessor, preprocessor_path)
    
    with open(metrics_path, "w", encoding="utf-8") as f:
        json.dump(metrics, f, indent=2)
        
    print(f"Model saved to {model_path}")
    print(f"Preprocessor saved to {preprocessor_path}")
    print(f"Metrics saved to {metrics_path}")
    print(f"Accuracy: {acc:.4f} | F1: {f1:.4f}")
    
    return metrics

if __name__ == "__main__":
    train_severity_model()
