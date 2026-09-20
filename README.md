# ReliefOps: AI-Based Disaster Relief & Resource Allocation System

An enterprise-grade, microservices-driven disaster relief management and automated resource allocation platform. ReliefOps connects citizens, field response units, non-governmental organizations (NGOs), and government disaster management authorities during severe environmental emergencies.

---

## 📌 Project Overview & Problem Statement

During environmental disasters (such as floods, cyclones, earthquakes, and landslides), emergency response coordinators face critical operational bottlenecks:
- **Delayed Risk Assessment:** Ground data is fragmented, delaying accurate disaster severity evaluation.
- **Triage Overload:** Emergency citizen SOS requests arrive in high volumes without automated urgency prioritization.
- **Resource Misallocation:** Food, clean water, medical kits, and rescue personnel are distributed without structured alignment to disaster severity and population scale.
- **Operational Silos:** Shelters, volunteer cadres, relief inventory depots, and incident command centers operate on disparate tools.

**ReliefOps** addresses these challenges through a unified platform that:
1. Assesses disaster severity using a validated machine learning model (`ExtraTreesClassifier`).
2. Prioritizes incoming citizen SOS requests based on urgency, affected persons, and vulnerability indicators.
3. Generates deterministic emergency resource requirements and orchestrates logistics across relief depots, camps, and volunteers.
4. Provides real-time geospatial risk mapping and interactive conversational emergency guidance powered by Google Gemini.

---

## 🧠 AI Architecture

ReliefOps implements a **Dual-AI Architecture** that strictly separates statistical predictive machine learning from generative conversational assistance:

```
                                  ┌──────────────────────────────────────────────────────────┐
                                  │                     RELIEFOPS SYSTEM                     │
                                  └─────────────┬──────────────────────────────┬─────────────┘
                                                │                              │
                                                ▼                              ▼
                 ┌──────────────────────────────────────────┐   ┌──────────────────────────────────────────┐
                 │       PREDICTIVE ML ENGINE (SUPERVISED)  │   │      CONVERSATIONAL ASSISTANT (LLM)      │
                 │          ExtraTreesClassifier            │   │         Google Gemini 3.5 Flash-Lite     │
                 ├──────────────────────────────────────────┤   ├──────────────────────────────────────────┤
                 │ • Authoritative severity classification  │   │ • Interactive emergency citizen guidance │
                 │ • Outputs: LOW / MEDIUM / HIGH / CRITICAL│   │ • Safety protocols & evacuation advice   │
                 │ • Numerical score (0-100) & confidence   │   │ • Context-aware app navigation aid       │
                 │ • NOT handled by Gemini                  │   │ • Deterministic local fallback engine    │
                 └────────────────────┬─────────────────────┘   └──────────────────────────────────────────┘
                                      │
                                      ▼
                 ┌──────────────────────────────────────────┐
                 │     DETERMINISTIC DOMAIN LOGIC ENGINE    │
                 ├──────────────────────────────────────────┤
                 │ • Scales emergency food, water, medical, │
                 │   and personnel requirements using       │
                 │   severity score & population multipliers│
                 │ • Dispatches logistics via allocation-svc│
                 └──────────────────────────────────────────┘
```

### 1. Authoritative Predictive ML: `ExtraTreesClassifier`
* **Purpose:** The machine learning model is solely responsible for predicting disaster severity from geographical, environmental, and demographic features. **Google Gemini is NOT used for severity prediction.**
* **Algorithm:** `ExtraTreesClassifier` (Extremely Randomized Trees)
* **Model Parameters:**
  - `n_estimators`: `200`
  - `criterion`: `"entropy"`
  - `class_weight`: `"balanced"`
  - `random_state`: `42`
* **Features (7 inputs):**
  - Categorical (One-Hot Encoded): `disaster_type`
  - Numerical (StandardScaler): `affected_population`, `rainfall_24h_mm`, `terrain_slope_deg`, `river_water_level_m`, `rainfall_per_slope` (derived domain feature), `water_pop_interaction` (derived interaction feature)
* **Target Classes:** `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`
* **Dataset & Split:**
  - Total records: **1,250**
  - Training set: **1,000** records (80%)
  - Test set: **250** records (20%, stratified)
* **Evaluation Metrics:**
  - **Test Accuracy:** **`89.20%`** (`0.892`)
  - **5-Fold Stratified Cross-Validation Accuracy:** **`88.90%` ± `2.33%`**
  - **Weighted F1-Score:** **`89.08%`** (`0.8908`)
  - **Macro F1-Score:** **`79.46%`** (`0.7946`)
  - **Weighted Precision:** **`89.15%`** | **Weighted Recall:** **`89.20%`**

### 2. Conversational Emergency Assistant: Google Gemini 3.5 Flash-Lite
* **Purpose:** Powers the interactive Smart Assistant widget (`POST /chat`) to provide situational safety advice, cyclone/flood protocols, shelter navigation, and emergency instructions.
* **Model:** `gemini-3.5-flash-lite` (via Google Gemini API / Generative Language endpoint).
* **Multi-Turn Context:** Passes conversation history and active application context (user role, current page, affected sector) to formulate grounded responses.
* **Deterministic Fallback Engine:** If the Gemini API key is unconfigured, rate-limited, or offline, the AI service automatically falls back to an internal, rule-based emergency guidance system (`get_deterministic_chat_response`) ensuring uninterrupted emergency assistance.

### 3. Resource Allocation Engine: Deterministic Domain Logic
* **Design Distinction:** ReliefOps does **not** use black-box machine learning for resource allocation quantities.
* Instead, resource requirement estimations (food ration kits, drinking water liters, medical trauma kits, rescue personnel) are calculated through **transparent, deterministic domain rules and mathematical formulas** scaled by the ML-predicted severity score (`sev_mult = max(0.5, severity_score / 50.0)`) and affected population.
* The backend `allocation-service` matches these requirements against live depot stocks, active shelters, and available volunteers.

---

## 🌟 Key Architecture & Tech Stack

### 1. Frontend (`/frontend`)
- **Core Stack:** React 19, Vite, TailwindCSS, Lucide Icons, Framer Motion.
- **Mapping & Geolocation:** Leaflet & React-Leaflet for spatial visualization of disaster zones, relief camps, and emergency incidents.
- **State & Telemetry:** React Context API (`LiveContext`, `AuthContext`) with polling and BroadcastChannel cross-tab synchronization.
- **Resilience:** Dual HTTP resolution routing to `http://localhost:8000` with automated fallback to `http://127.0.0.1:8000`.

### 2. Backend Microservices (`/backend`)
- **Framework:** Spring Boot 3.3.5, Java 21, Spring Cloud.
- **Service Discovery & Gateway:** Netflix Eureka (`eureka-server`) & Spring Cloud Gateway (`api-gateway`).
- **Security:** Spring Security with JSON Web Tokens (JWT) and Role-Based Access Control (RBAC).
- **Database:** MySQL relational database (`reliefops_db`) with secure environment-based credential loading (`${DB_PASSWORD}`).
- **Microservices Breakdown:**
  - `eureka-server` (Port `8761`): Service Registry & Discovery.
  - `api-gateway` (Port `8080`): Unified Routing, CORS Handling & JWT Validation.
  - `user-service` (Port `8081`): Authentication, Registration & RBAC Profiles.
  - `disaster-service` (Port `8082`): Disaster Incidents & Citizen SOS Emergency Requests.
  - `resource-service` (Port `8083`): Inventory Depots, Stock Items & Dispatches.
  - `volunteer-service` (Port `8084`): Volunteer Cadres, Skills & Rescue Mission Assignments.
  - `shelter-service` (Port `8085`): Relief Camps, Capacity & Real-Time Occupancy.
  - `allocation-service` (Port `8086`): Cross-Service Logistics Matching Engine.

### 3. AI Service (`/ai-service`)
- **Framework:** Python 3.11, FastAPI, Uvicorn, scikit-learn, joblib, pandas, numpy, pydantic.
- **API Documentation:** Interactive Swagger UI available at `http://localhost:8000/docs`.

---

## 📡 AI Service Endpoints (`Port 8000`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/predict-severity` | Accepts disaster characteristics (type, population, rainfall, slope, river level). Returns ML severity prediction (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`), severity score (0–100), confidence percentage, class probabilities, explainable factors, and recommended resource allocations. |
| `GET` | `/model-info` | Returns authoritative model metrics, architecture details (`ExtraTreesClassifier`), hyperparameter configuration, dataset records, test accuracy (`89.20%`), cross-validation score, and F1 metrics. |
| `POST` | `/prioritize-request` | Triages emergency citizen SOS requests based on request type, affected count, and urgency indicators. Returns priority score (0–100) and priority tier (`P1-Critical`, `P2-High`, `P3-Medium`, `P4-Low`). |
| `POST` | `/chat` | Conversational emergency assistant endpoint powered by Google Gemini 3.5 Flash-Lite with multi-turn conversation history and deterministic fallback. |

---

## 👥 Seeded Test User Accounts (Development / Demo Only)

> [!WARNING]
> **DEVELOPMENT / DEMO CREDENTIALS ONLY**
> The following accounts are automatically seeded at startup by `UserDataInitializer.java` strictly for local testing, demonstration, and evaluation purposes. **Do NOT use these credentials in a production deployment.**

| Role | Email | Password | Scope & Responsibilities |
| :--- | :--- | :--- | :--- |
| **ADMIN** | `admin@reliefops.com` | `password123` | National Emergency Operations Center (NEOC) master access, system configuration, all modules. |
| **NGO** | `ngo@reliefops.com` | `password123` | Log relief supplies, manage NGO-sponsored relief camps, dispatch logistics. |
| **FIELD_OFFICER** | `field@reliefops.com` | `password123` | Ground command, volunteer mission dispatch, emergency SOS triage. |
| **VOLUNTEER** | `volunteer@reliefops.com` | `password123` | View assigned field rescue missions, update rescue status, complete tasks. |
| **CITIZEN** | `citizen@reliefops.com` | `password123` | Submit SOS emergency calls, view live hazard risk maps and nearest shelters. |

---

## 🚀 Quickstart & Local Setup

### Prerequisites
- **Java**: JDK 21
- **Build Tool**: Apache Maven 3.9+
- **Node.js**: Node.js 18+ & npm
- **Python**: Python 3.11+
- **Database**: MySQL 8.x running on `localhost:3306`

---

### Step 1: Database Setup & Environment Variable
1. Create the MySQL database:
   ```sql
   CREATE DATABASE IF NOT EXISTS reliefops_db;
   ```
2. Set the `DB_PASSWORD` environment variable for your local MySQL root user:
   - **Windows (PowerShell):**
     ```powershell
     $env:DB_PASSWORD="your_mysql_password"
     # Or permanently for your user account:
     [System.Environment]::SetEnvironmentVariable('DB_PASSWORD', 'your_mysql_password', 'User')
     ```
   - **Linux / macOS:**
     ```bash
     export DB_PASSWORD="your_mysql_password"
     ```

---

### Step 2: Start the FastAPI AI Service
1. Navigate to the AI service directory:
   ```bash
   cd ai-service
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Configure the local environment file (`.env`):
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set your Google Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-3.5-flash-lite
   ```
   *(Note: If no key is provided, the service will run using the deterministic fallback engine).*
4. Start the AI service:
   ```bash
   python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
   ```
   Verify at `http://localhost:8000/docs`.

---

### Step 3: Start Eureka Discovery Server & Microservices
In separate terminal sessions (ensuring `DB_PASSWORD` is set in the environment):

1. **Start Eureka Server First:**
   ```bash
   cd backend/eureka-server
   mvn spring-boot:run
   ```
   Verify Eureka Dashboard at `http://localhost:8761`.

2. **Start Backend Microservices:**
   ```bash
   cd backend/user-service && mvn spring-boot:run
   cd backend/disaster-service && mvn spring-boot:run
   cd backend/resource-service && mvn spring-boot:run
   cd backend/volunteer-service && mvn spring-boot:run
   cd backend/shelter-service && mvn spring-boot:run
   cd backend/allocation-service && mvn spring-boot:run
   ```

3. **Start API Gateway:**
   ```bash
   cd backend/api-gateway
   mvn spring-boot:run
   ```
   API Gateway runs on `http://localhost:8080`.

---

### Step 4: Start Frontend Dev Server
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 📂 Project Repository Structure

```
AI-BASED-DISASTER-RELIEF-AND-RESOURCES-ALLOCATION-SYSTEM/
├── frontend/                     # React 19 + Vite UI
│   ├── src/
│   │   ├── components/           # UI Components (Chatbot, Map, Navbar)
│   │   ├── context/              # LiveContext & AuthContext
│   │   ├── pages/                # Incident Command, Triage, Volunteers, Camps
│   │   └── services/             # API clients (Gateway & AI service)
│   └── package.json
├── backend/                      # Spring Boot 3.3.5 Microservices
│   ├── eureka-server/            # Port 8761: Service Discovery Server
│   ├── api-gateway/              # Port 8080: Gateway & JWT Routing
│   ├── user-service/             # Port 8081: Auth & User Management
│   ├── disaster-service/         # Port 8082: Disasters & Citizen SOS Requests
│   ├── resource-service/         # Port 8083: Depot Inventory & Dispatches
│   ├── volunteer-service/        # Port 8084: Volunteers & Rescue Missions
│   ├── shelter-service/          # Port 8085: Relief Camps & Occupancy
│   └── allocation-service/       # Port 8086: Cross-Service Allocation Engine
├── ai-service/                   # Python 3.11 / FastAPI AI Engine
│   ├── dataset/                  # disaster_severity_dataset.csv (1,250 records)
│   ├── models/                   # severity_model.pkl & preprocessor.pkl
│   ├── train_model.py            # ExtraTrees training pipeline
│   ├── model_metrics.json        # Verified model metrics
│   ├── main.py                   # FastAPI app & Gemini 3.5 Flash-Lite integration
│   ├── requirements.txt          # Python dependencies
│   ├── .env.example              # Environment template
│   └── .gitignore
├── .gitignore
└── README.md
```

---

## 📄 License
This project is licensed under the MIT License - see the repository license for details.
