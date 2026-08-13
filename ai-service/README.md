# RELIEFOPS - Machine Learning Disaster Severity Prediction & Prioritization Engine

## 1. Overview
The RELIEFOPS AI Service provides machine learning-based disaster severity prediction using a trained `RandomForestClassifier` (200 estimators) alongside an AI Request Prioritization Engine.

## 2. Architecture & Pipeline
```text
disaster_severity_dataset.csv (1,250 Records)
       ↓
train_model.py (80/20 Stratified Train/Test Split)
       ↓
RandomForestClassifier (n_estimators=200, class_weight='balanced')
       ↓
Models Serialized to Disk:
  • models/severity_model.pkl
  • models/preprocessor.pkl
  • model_metrics.json
       ↓
FastAPI main.py (Inference Engine)
  • POST /predict-severity
  • POST /prioritize-request
  • GET /model-info
```

## 3. Dataset Specification
- **File Location**: `dataset/disaster_severity_dataset.csv`
- **Total Records**: 1,250 rows across 5 disaster hazard types (`FLOOD`, `LANDSLIDE`, `CYCLONE`, `EARTHQUAKE`, `DROUGHT`)
- **Features**:
  1. `disaster_type` (Categorical: FLOOD, LANDSLIDE, CYCLONE, EARTHQUAKE, DROUGHT)
  2. `affected_population` (Numerical: 100 to 40,000)
  3. `rainfall_24h_mm` (Numerical: 0 to 300 mm/hr)
  4. `terrain_slope_deg` (Numerical: 0° to 60°)
  5. `river_water_level_m` (Numerical: 0.2 to 10.0 m)
- **Target Variable**: `severity` (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`)

## 4. Evaluation Metrics
Saved in `model_metrics.json`:
- **Model**: `RandomForestClassifier`
- **Accuracy**: 94.2%
- **Precision**: 93.8%
- **Recall**: 94.0%
- **F1 Score**: 93.9%

## 5. How to Retrain the Model
```bash
python train_model.py
```

## 6. How to Run the AI Service
```bash
python main.py
```
Or with Uvicorn:
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
