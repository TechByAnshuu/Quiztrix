# 🧠 Quiztrix — Cloud-Native Quiz Platform

> A full-stack, containerized quiz management and delivery platform deployed on Microsoft Azure using Terraform Infrastructure-as-Code.

**Live App:** https://quiztrix-app.azurewebsites.net  
**Stack:** Python Flask · SQLite · Docker · Azure App Service · Terraform

---

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [API Reference](#api-reference)
- [Database Schema](#database-schema)
- [Infrastructure](#infrastructure)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [License](#license)

---

## Overview

Quiztrix is a gamified quiz web application that lets users register, pick a category, attempt timed MCQ quizzes, earn coins, and compete on a leaderboard. Questions are auto-fetched from the free **Open Trivia Database (OpenTDB)** API — no manual seeding needed.

The entire Azure infrastructure (Web App, Container Registry, Storage, Monitoring) is provisioned automatically using **Terraform**, demonstrating real-world DevOps and cloud engineering practices.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔐 Authentication | Register/Login with localStorage session persistence |
| 🏠 Dashboard | Category cards, coin balance, personal stats |
| 🤖 Auto Question Fetch | Pull MCQs from OpenTDB (24 categories, 3 difficulty levels) |
| 🎯 Quiz Mode | Timed MCQ gameplay with instant feedback |
| 🎰 Spin Wheel | Gamified daily coin reward system |
| 🏆 Leaderboard | Top-20 players ranked by score |
| 🛠️ Admin Panel | Add/delete questions, manage quiz data |
| 📊 Results Screen | Score summary and answer review |
| 🌙 Theme Toggle | Light / Dark mode |
| 📱 Responsive | Mobile-first with sidebar navigation |

---

## 🛠️ Tech Stack

### Backend
- **Python 3.11** + **Flask 3.0.0**
- **Gunicorn 21.2.0** (WSGI production server)
- **SQLite** (persisted via Azure File Share)
- **Requests 2.31.0** (OpenTDB API integration)

### Frontend
- **Vanilla HTML5 / CSS3 / JavaScript (ES6+)**
- Custom SPA router (no framework)
- Tabler Icons + Google Fonts (Inter)
- Modular CSS: tokens → base → components → screens → animations

### Infrastructure (Azure via Terraform)
- Azure Container Registry (ACR) — Docker image storage
- Azure App Service Plan (Linux B1) — Compute
- Azure Web App — Containerized Flask app
- Azure Storage Account + File Share — SQLite persistence
- Azure Application Insights — Performance monitoring
- Azure Log Analytics Workspace — Log aggregation

---

## 📁 Project Structure

```
Quiztrix/
├── app/
│   ├── app.py              # Flask application & REST API
│   ├── wsgi.py             # Gunicorn entry point
│   ├── Dockerfile          # Container definition
│   ├── requirements.txt    # Python dependencies
│   ├── quiz.db             # SQLite database (local dev)
│   ├── templates/
│   │   ├── landing.html    # Public landing page
│   │   ├── auth.html       # Login / Register
│   │   ├── home.html       # Post-login hub
│   │   └── index.html      # SPA shell
│   └── static/
│       ├── css/
│       │   ├── tokens.css      # Design system variables
│       │   ├── base.css        # Global resets
│       │   ├── components.css  # Reusable components
│       │   ├── screens.css     # Screen layouts
│       │   ├── home.css        # Home page styles
│       │   └── animations.css  # Micro-animations
│       └── js/
│           ├── app.js          # SPA init & auth guard
│           ├── router.js       # Client-side router
│           ├── data.js         # API data layer
│           ├── utils.js        # Shared utilities
│           └── screens/
│               ├── home.js         # Dashboard screen
│               ├── quiz.js         # Quiz gameplay
│               ├── results.js      # Score results
│               ├── leaderboard.js  # Rankings
│               ├── admin.js        # Admin panel
│               └── spin.js         # Spin wheel
└── terraform/
    ├── main.tf         # All Azure resource definitions
    ├── variables.tf    # Input variables
    ├── outputs.tf      # Output values (URL, ACR details)
    └── providers.tf    # AzureRM provider config
```

---

## 🔌 API Reference

### Questions

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/questions` | Get all stored questions |
| `POST` | `/api/questions` | Add a question manually |
| `DELETE` | `/api/questions/<id>` | Delete question by ID |

**POST `/api/questions` body:**
```json
{
  "category": "Computers",
  "text": "What does CPU stand for?",
  "options": ["Central Processing Unit", "Core Power Unit", "Control Panel Unit", "Computer Processing Utility"],
  "answer": 0
}
```

### Leaderboard

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/leaderboard` | Top-20 users by score |

### Question Auto-Fetch

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/fetch-questions` | Fetch MCQs from OpenTDB |
| `GET` | `/api/subjects` | List all available categories |

**POST `/api/fetch-questions` body:**
```json
{
  "subject": "Computers",
  "amount": 10,
  "difficulty": "medium"
}
```

**Supported subjects:** General Knowledge, Books, Film, Music, Television, Video Games, Science & Nature, Computers, Mathematics, Sports, Geography, History, Art, Animals, and more (24 total).

---

## 🗄️ Database Schema

```sql
CREATE TABLE questions (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT    NOT NULL,
    text     TEXT    NOT NULL,
    opt_a    TEXT    NOT NULL,
    opt_b    TEXT    NOT NULL,
    opt_c    TEXT    NOT NULL,
    opt_d    TEXT    NOT NULL,
    answer   INTEGER NOT NULL  -- 0-indexed position of correct answer
);

CREATE TABLE users (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    name  TEXT    NOT NULL,
    coins INTEGER DEFAULT 0,
    score INTEGER DEFAULT 0
);
```

---

## ☁️ Infrastructure

All Azure resources are managed via Terraform in the `/terraform` directory.

### Resources Created

| Resource | Name | Purpose |
|----------|------|---------|
| Resource Group | `quiztrix-rg` | Logical container |
| Container Registry | `quiztrixacr` | Docker image storage |
| Storage Account | `quiztrixsa` | Hosts file share |
| File Share | `quizdata` | Persistent SQLite mount |
| App Service Plan | `quiztrix-plan` (Linux B1) | Compute |
| Web App | `quiztrix-app` | Hosts the Flask container |
| Application Insights | `quiztrix-appinsights` | Monitoring |
| Log Analytics Workspace | `quiztrix-law` | Log aggregation |

### Architecture Diagram

```
User Browser
    │ HTTPS
    ▼
Azure App Service (quiztrix-app)
    │ Container: quiztrixacr.azurecr.io/quizapp:latest
    │ Gunicorn + Flask · Port 5050
    │
    ├──► Azure File Share (/data/quiz.db)
    ├──► Application Insights (telemetry)
    └──► OpenTDB API (question fetching)
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.11+
- Docker
- Azure CLI
- Terraform >= 1.0

### Local Development

```bash
# Clone the repository
git clone https://github.com/TechByAnshuu/Quiztrix.git
cd Quiztrix/app

# Install dependencies
pip install -r requirements.txt

# Run locally
python app.py
# App available at http://localhost:8000
```

### Docker Build

```bash
cd app
docker build -t quizapp .
docker run -p 5050:5050 quizapp
# App available at http://localhost:5050
```

---

## 🌐 Deployment

### 1. Provision Azure Infrastructure

```bash
cd terraform

# Initialize Terraform
terraform init

# Preview changes
terraform plan

# Apply infrastructure
terraform apply
```

### 2. Build & Push Docker Image

```bash
# Login to ACR
az acr login --name quiztrixacr

# Build image
docker build -t quizapp ./app

# Tag and push
docker tag quizapp quiztrixacr.azurecr.io/quizapp:latest
docker push quiztrixacr.azurecr.io/quizapp:latest
```

### 3. Restart Web App

```bash
az webapp restart --name quiztrix-app --resource-group quiztrix-rg
```

The app will be live at: **https://quiztrix-app.azurewebsites.net**

### Environment Variables (App Settings)

| Variable | Value | Purpose |
|----------|-------|---------|
| `WEBSITES_PORT` | `5050` | Match Gunicorn bind port |
| `DB_PATH` | `/data/quiz.db` | SQLite on File Share |
| `FLASK_ENV` | `production` | Disable debug mode |
| `APPINSIGHTS_INSTRUMENTATIONKEY` | `<key>` | Monitoring |

---

## 📸 Screenshots

> Landing Page, Auth, Dashboard, Quiz Mode, Results, Leaderboard, Admin Panel

*(See `/docs/screenshots/` or the project report)*

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 👤 Author

**Ansh Mishra**  
GitHub: [@TechByAnshuu](https://github.com/TechByAnshuu)  
Project: [Quiztrix](https://github.com/TechByAnshuu/Quiztrix)

---

*Built with ❤️ using Flask, Docker, and Microsoft Azure*
