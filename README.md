# ERP Management System

A full-stack **Enterprise Resource Planning (ERP)** platform built using the **MERN Stack**. The application centralizes business operations through secure authentication, reusable dashboard components, RESTful APIs, and scalable architecture.

---

## 📖 Overview

The ERP Management System provides an integrated platform for managing business operations through a responsive web dashboard.

The project follows a modular architecture where the React frontend communicates with a Node.js backend via REST APIs. Authentication, authorization, dashboard management, and reusable data components are separated into dedicated layers to improve maintainability and scalability.

---

## 🚀 Features

- JWT Authentication
- Protected Routes
- Role-Based Authorization
- Dashboard Analytics
- Dynamic Data Tables
- CRUD Operations
- Password Recovery (OTP)
- Redux State Management
- Axios API Layer
- Centralized Error Handling
- Responsive Design

---

## 🏗 Architecture

```mermaid
flowchart TD

subgraph Client
React["React Frontend"]
Redux["Redux Store"]
Protected["Protected Routes"]
Axios["Axios API"]
end

subgraph Server
Express["Express Server"]
Controllers["Controllers"]
Services["Services"]
Models["MongoDB Models"]
end

Database[(MongoDB)]

React --> Redux
React --> Protected
React --> Axios

Axios --> Express
Express --> Controllers
Controllers --> Services
Services --> Models
Models --> Database
```

---

## 🧩 Project Structure

```
ERP
│
├── Frontend
│   ├── React
│   ├── Redux
│   ├── Components
│   ├── Dashboard
│   ├── Protected Routes
│   └── API Gateway
│
├── Backend
│   ├── Routes
│   ├── Controllers
│   ├── Services
│   ├── Models
│   ├── Middleware
│   └── Utilities
│
└── MongoDB
```

---

## ⚙ Tech Stack

### Frontend

- React
- Redux
- Axios
- Vite
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- JWT Authentication

### Database

- MongoDB

---

## 🔄 Request Flow

```
Browser

↓

React Application

↓

Protected Route

↓

Axios API Gateway

↓

Express Router

↓

Controller

↓

Service Layer

↓

MongoDB

↓

Response

↓

React Dashboard
```

---

## 📂 Core Modules

### Frontend

- Dashboard
- Authentication
- Protected Routes
- Redux Store
- Shared Data Table
- API Gateway
- Error Boundary

### Backend

- Authentication
- User Management
- OTP Recovery
- CRUD APIs
- Middleware
- Error Handling
- Service Layer

---

## 📈 Highlights

- Modular MERN Architecture
- Service Layer Pattern
- Reusable Components
- Secure Authentication
- Enterprise Dashboard
- RESTful API Design
- Clean Separation of Concerns

---

## 🚧 Future Improvements

- WebSocket Notifications
- Advanced Role Management
- Docker Deployment
- CI/CD Pipeline
- Reporting Module
- Audit Logs
- Analytics Dashboard

---

## 👨‍💻 Author

**Abhinav Mishra**

Python Developer • AI/ML Engineer • Full Stack Developer

GitHub: https://github.com/abhadimishra
