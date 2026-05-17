# 📚 MERN Bookstore Application

A full-stack, responsive Bookstore web application built using the **MERN Stack** (MongoDB, Express.js, React, Node.js). The application provides an intuitive user interface for searching, filtering, and managing books, backed by a secure and scalable REST API with JWT authentication.

[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-181717?style=flat-square&logo=github)](https://github.com/malikanu09/mern.bookstore)

---

## 🚀 Key Features

### 🔐 Authentication & Authorization
* **Secure Authentication:** User signup and login implemented using **JSON Web Tokens (JWT)** and **bcryptjs** for secure password hashing.
* **Persistent Sessions:** State management ensuring a seamless user experience across page reloads.

### 📖 Book Management & Navigation
* **Dynamic Book Filtering:** Users can effortlessly filter books by categories (e.g., Fiction, Tech, History) and genres.
* **Real-time Search:** Instantly find books by title, author, or description using an optimized search mechanism.
* **CRUD Operations:** Authenticated users or admins can Add, View, Update, and Delete book listings dynamically.

### 🎨 User Interface & Design
* **Modern UI:** Crafted beautifully using **React** and styled with **Tailwind CSS**.
* **Responsive Layout:** Optimized perfectly for Mobile, Tablet, and Desktop screens.

---

## 🛠️ Tech Stack Architecture

The repository is structured as a Monorepo containing both the decoupled client and server architectures:

### Frontend
* **Core Library:** React.js (Vite configuration)
* **Styling:** Tailwind CSS / PostCSS
* **Routing:** React Router DOM
* **State Management & API Calls:** Axios & React Context API

### Backend
* **Environment:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB Atlas (Cloud)
* **ODM Layer:** Mongoose
* **Security:** JWT (JSON Web Tokens), Cors, Dotenv

---

## 📂 Repository Structure

```text
mern.bookstore/
│
├── Frontend/               # React client application (Vite setup)
│   ├── public/             # Static public assets
│   ├── src/                # Core application components, views, context
│   └── package.json        # Frontend configuration & scripts
│
└── Backend/                # Node.js / Express API server
    ├── models/             # Database Schemas (User, Book)
    ├── routes/             # Express API Endpoints (Auth, Books)
    ├── server.js           # Server entry point
    └── package.json        # Backend configuration & scripts