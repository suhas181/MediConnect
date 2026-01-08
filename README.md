# 🩺 MediConnect – Healthcare Management Platform

MediConnect is a modern healthcare dashboard that connects doctors and patients through an intuitive, role-based interface for smarter care management and better health outcomes.

---

## 🚀 Problem Statement
Doctors and clinics often rely on fragmented tools to manage patients, prescriptions, and follow-ups. This leads to missed alerts, poor medication adherence, and delayed interventions.

---

## 💡 Solution
MediConnect provides a unified, easy-to-use platform that helps doctors and patients stay connected, monitor health status, and take timely action using intelligent frontend workflows.

---

## ✨ Key Features

- 👨‍⚕️ **Dual Portal System**  
  Separate dashboards for doctors and patients with role-based views

- 🔔 **Smart Health Alerts**  
  Frontend logic highlights risk conditions and enables one-click warning alerts

- 💊 **Medication & Prescription Tracking**  
  Digital prescription and medication reminder UI

- 📊 **Health Score Monitoring**  
  Visual indicators to track patient adherence and trends

- 📅 **Appointment Management**  
  Organized appointment listings and status tracking

- 🎨 **Modern Responsive UI**  
  Clean, mobile-friendly interface designed for real healthcare workflows

---

## 🛠 Tech Stack

- **Frontend:** React + TypeScript  
- **Build Tool:** Vite  
- **Styling:** Tailwind CSS + shadcn/ui  
- **Animations:** Framer Motion  
- **State Management:** React Hooks  
- **Forms & Validation:** React Hook Form + Zod  
- **Icons:** Lucide React  

---

## 🎥 Demo Flow (Hackathon)

1. Landing Page → Get Started  
2. Doctor Dashboard Overview  
3. Patient List with Health Scores  
4. Trigger Smart Warning Alert  
5. Patient View Dashboard  

---

## ⚙️ Getting Started
After starting the dev server, open the local URL shown in the terminal
(e.g. http://localhost:8080).


```bash
git clone https://github.com/suhas181/MediConnect.git
cd MediConnect
npm install
npm run dev
src/
├── components/          # Reusable UI components
│   ├── ui/              # shadcn/ui components
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
├── pages/               # Route-level components
└── assets/              # Static assets
