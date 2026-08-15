# RELIEFOPS - Machine Learning Disaster Severity Prediction & Featherless LLM Assistant Engine

## 1. Overview
The RELIEFOPS AI Service provides a dual-AI architecture:
1. **ExtraTreesClassifier Engine**: Authoritative machine learning model for multi-hazard disaster severity prediction (`89.20%` test accuracy, `88.90%` 5-fold CV accuracy).
2. **Featherless.ai LLM Assistant**: Natural-language emergency assistant powering `POST /chat` with context-aware safety guidance and open-source LLM inference.

## 2. Architecture & Pipeline
```text
disaster_severity_dataset.csv (1,250 Records)
       ↓
train_model.py (80/20 Stratified Train/Test Split)
       ↓
ExtraTreesClassifier (n_estimators=200, criterion="entropy", class_weight="balanced")
       ↓
Models Serialized to Disk:
  • models/severity_model.pkl
  • models/preprocessor.pkl
  • model_metrics.json
       ↓
FastAPI main.py (Inference & LLM Proxy Engine)
  • POST /predict-severity    (ExtraTrees Model Inference)
  • POST /prioritize-request  (Multi-factor Prioritization)
  • POST /chat                (Featherless.ai LLM + Local Fallback)
  • GET /model-info           (Model Telemetry)
```

## 3. Featherless.ai LLM Integration & Environment Setup
To enable Featherless LLM conversational assistance:
1. Copy `.env.example` to `.env` in the `ai-service/` directory:
   ```bash
   cp .env.example .env
   ```
2. Configure your official Featherless API Key:
   ```env
   FEATHERLESS_API_KEY=your_official_featherless_api_key
   FEATHERLESS_MODEL=Qwen/Qwen2.5-7B-Instruct
   ```
3. If `FEATHERLESS_API_KEY` is omitted or offline, `POST /chat` automatically defaults to the safe deterministic ReliefOps operational assistant response.

## 4. Dataset Specification
- **File Location**: `dataset/disaster_severity_dataset.csv`
- **Total Records**: 1,250 rows across 5 disaster hazard types (`FLOOD`, `LANDSLIDE`, `CYCLONE`, `EARTHQUAKE`, `DROUGHT`)
- **Features**:
  1. `disaster_type` (Categorical: FLOOD, LANDSLIDE, CYCLONE, EARTHQUAKE, DROUGHT)
  2. `affected_population` (Numerical: 100 to 40,000)
  3. `rainfall_24h_mm` (Numerical: 0 to 300 mm/hr)
  4. `terrain_slope_deg` (Numerical: 0° to 60°)
  5. `river_water_level_m` (Numerical: 0.2 to 10.0 m)
  6. `rainfall_per_slope` (Derived soil saturation index)
  7. `water_pop_interaction` (Derived humanitarian risk index)
- **Target Variable**: `severity` (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`)

## 5. Evaluation Metrics
Saved in `model_metrics.json`:
- **Model**: `ExtraTreesClassifier`
- **Test Accuracy**: 89.20% (0.892)
- **5-Fold Stratified CV Accuracy**: 88.90% ± 2.33%
- **Weighted Precision**: 89.15% (0.8915)
- **Weighted Recall**: 89.20% (0.8920)
- **Weighted F1 Score**: 89.08% (0.8908)
- **Macro F1 Score**: 79.46% (0.7946)

## 6. How to Run the AI Service
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
