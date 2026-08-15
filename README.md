# ReliefOps: AI-Based Disaster Relief & Resource Allocation System

An enterprise-grade, microservices-driven disaster relief management and automated resource allocation platform. The platform connects citizens, field response units, non-governmental organizations (NGOs), and government agencies during severe environmental emergencies.

---

## 🌟 Key Architecture & Tech Stack

### 1. Frontend (`/frontend`)
- **Core Stack**: React 19, Vite, TailwindCSS, Lucide Icons, Framer Motion.
- **Mapping & Geolocation**: Leaflet & React-Leaflet for live spatial mapping of disaster zones.
- **State & Telemetry**: React Context API (`LiveContext`, `AuthContext`) with automatic HTTP polling & BroadcastChannel sync.

### 2. Backend Microservices (`/backend`)
- **Framework**: Spring Boot 3.3.5, Java 21, Spring Cloud (Eureka Service Discovery & Spring Cloud API Gateway).
- **Security & Authorization**: JWT (JSON Web Tokens), Spring Security with RBAC (Role-Based Access Control).
- **Database**: MySQL / H2 JPA repositories for transactional persistence.
- **Services**:
  - `eureka-server` (Port 8761): Service Registry & Discovery.
  - `api-gateway` (Port 8080): Unified API Routing & JWT Validation.
  - `user-service` (Port 8081): Authentication, User Management & RBAC.
  - `disaster-service` (Port 8082): Disaster Incidents & Emergency SOS Requests.
  - `resource-service` (Port 8083): Inventory Depots, Stock Tracking & Dispatches.
  - `volunteer-service` (Port 8084): Volunteer Cadres, Field Rescue Missions & Status Updates.
  - `shelter-service` (Port 8085): Relief Camps & Shelter Occupancy.
  - `allocation-service` (Port 8086): Automated Resource Dispatch & Matched Relief Logistics.

### 3. AI Service (`/ai-service`)
- **Framework**: Python 3.11 / FastAPI, scikit-learn, joblib.
- **Dual AI Architecture**:
  1. **Authoritative ML Model (`ExtraTreesClassifier`)**:
     - `n_estimators=200`, `criterion="entropy"`, `class_weight="balanced"`.
     - **Test Accuracy**: **`89.20%`** (`0.892`) across 1,250 records (1,000 train / 250 test).
     - **5-Fold Stratified CV Accuracy**: **`88.90%` ± `2.33%`**.
     - **Weighted F1**: **`89.08%`**, **Macro F1**: **`79.46%`**.
     - **Endpoints**: `/predict-severity`, `/model-info`, `/prioritize-request`.
  2. **Conversational Assistant (`Featherless.ai LLM`)**:
     - OpenAI-compatible LLM inference via `https://api.featherless.ai/v1`.
     - Context-aware emergency safety guidance, severity explanations, and shelter/resource navigation (`POST /chat`).
     - Safe local fallback when API key is unconfigured or service is offline.
- **Environment Configuration (`ai-service/.env`)**:
  ```bash
  FEATHERLESS_API_KEY=your_featherless_api_key_here
  FEATHERLESS_MODEL=Qwen/Qwen2.5-7B-Instruct
  ```

---

## 👥 Pre-Seeded Test User Accounts

The system automatically initializes test accounts upon backend startup (`UserDataInitializer.java`):

| Role | Email | Password | Scope & Responsibilities |
| :--- | :--- | :--- | :--- |
| **ADMIN** | `admin@reliefops.com` | `password123` | Master NEOC access, system configuration, all modules. |
| **NGO** | `ngo@reliefops.com` | `password123` | Log relief supplies, manage NGO-sponsored camps, view analytics. |
| **FIELD_OFFICER** | `field@reliefops.com` | `password123` | Field command, assign volunteers, triage emergency SOS calls. |
| **VOLUNTEER** | `volunteer@reliefops.com` | `password123` | Accept assigned field rescue missions, update status, complete missions. |
| **CITIZEN** | `citizen@reliefops.com` | `password123` | Submit SOS emergency requests, view live risk maps. |

---

## 🚀 Quickstart & Local Setup

### 1. Start Eureka Discovery Server & Microservices
```bash
# Navigate to microservice directory and run with Maven
cd backend/eureka-server
mvn spring-boot:run

# Launch individual microservices in separate terminals
cd backend/user-service && mvn spring-boot:run
cd backend/disaster-service && mvn spring-boot:run
cd backend/resource-service && mvn spring-boot:run
cd backend/volunteer-service && mvn spring-boot:run
cd backend/shelter-service && mvn spring-boot:run
cd backend/allocation-service && mvn spring-boot:run
cd backend/api-gateway && mvn spring-boot:run
```

### 2. Start Frontend Dev Server
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 📂 Project Repository Structure

```
Ai-based-Disaster-relief-and-resource-allocation-system/
├── frontend/                     # React 19 + Vite UI
├── backend/                      # Spring Boot 3.3.5 Microservices
│   ├── api-gateway/              # Port 8080 API Gateway
│   ├── eureka-server/            # Port 8761 Eureka Naming Server
│   ├── user-service/             # Port 8081 Auth & Users
│   ├── disaster-service/         # Port 8082 Incidents & SOS Requests
│   ├── resource-service/         # Port 8083 Inventory & Stock Dispatches
│   ├── volunteer-service/        # Port 8084 Volunteer Cadres & Missions
│   ├── shelter-service/          # Port 8085 Relief Camps
│   └── allocation-service/       # Port 8086 AI Resource Allocation Engine
├── ai-service/                   # FastAPI + Gemini AI Reasoning Engine
├── .gitignore
└── README.md
```
