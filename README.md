# 💬 instantChat — Real-Time Chat Application

A real-time chat application built with **React (Vite)**, **Tailwind CSS**, and **Firebase**, inspired by the tutorial:

**“Build a Real-Time Chat App with React, Firebase, and Tailwind CSS”**
👉 https://www.youtube.com/watch?v=sNDHYBeOQp4&t=11s

This project demonstrates practical Firebase usage including **Authentication** and **Firestore real-time database**, while reinforcing modern frontend architecture using React.

---

## 🚀 Live Links

- 🔗 **GitHub Repository:** https://github.com/keithowino/instantChat
- 🌐 **Portfolio:** https://pickaxe-and-shovel.vercel.app

_(Deployment link for this project might be added here later)_

---

## 🧠 Project Objective

This project is part of a hands-on learning journey focused on:

- Understanding Firebase Authentication (Google Sign-In)
- Working with Firestore real-time listeners (`onSnapshot`)
- Managing protected routes in React
- Structuring scalable React applications using context

---

## 🛠️ Tech Stack

- **Frontend:** React.js (Vite)
- **Routing:** React Router DOM
- **Styling:** Tailwind CSS + DaisyUI
- **Backend (BaaS):** Firebase
    - Authentication
    - Firestore Database

---

## ✨ Features

- 🔐 Google Authentication (Firebase Auth)
- 🔒 Protected Routes (only authenticated users access chat)
- 💬 Real-time messaging using Firestore
- 👤 User avatars and names displayed per message
- 📜 Auto-scroll to latest messages
- 🚪 Logout functionality
- ⚡ Instant UI updates via Firestore listeners

---

## 📂 Project Structure

```bash
src/
│── components/
│   ├── Navbar.jsx
│   └── chatroom/
│       ├── ChatBox.jsx
│       ├── Message.jsx
│       └── SendMessage.jsx
│
│── pages/
│   ├── Login.jsx
│   ├── ChatRoom.jsx
│   └── PageNotFound.jsx
│
│── routes/
│   └── Protected.jsx
│
│── lib/
│   ├── context/
│   │   └── AuthContext.jsx
│   └── firebase.config.js
│
│── App.jsx
│── main.jsx
```

---

## ⚙️ Getting Started

### 1. Fork the Repository

Forking creates your own copy of this project.

1. Go to:
   👉 https://github.com/keithowino/instantChat
2. Click the **Fork** button (top-right corner)
3. Select your GitHub account

---

### 2. Clone the Repository

Clone your forked repository to your local machine:

```bash
git clone https://github.com/YOUR_USERNAME/instantChat.git
```

Navigate into the project folder:

```bash
cd instantChat
```

---

### 3. Install Dependencies

Install required packages:

```bash
npm install
```

---

### 4. Run Development Server

```bash
npm run dev
```

Visit:

```
http://localhost:5173
```

---

## 🔥 Firebase Setup (Required)

This project depends heavily on Firebase. Follow carefully.

---

### 1. Create a Firebase Project

1. Go to 👉 https://console.firebase.google.com/
2. Click **“Add Project”**
3. Enter a project name (e.g., `instant-chat-app`)
4. Disable Google Analytics (optional)
5. Create project

---

### 2. Register a Web App

1. Inside your project → click **Web icon (</>)**
2. Register app
3. Copy the Firebase config object

---

### 3. Install Firebase SDK

```bash
npm install firebase
```

---

### 4. Configure Firebase

Create:

```
src/lib/firebase.config.js
```

Add:

```javascript
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
	apiKey: "YOUR_API_KEY",
	authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
	projectId: "YOUR_PROJECT_ID",
	storageBucket: "YOUR_PROJECT_ID.appspot.com",
	messagingSenderId: "XXXX",
	appId: "XXXX",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
```

---

### 5. Enable Authentication

1. Go to **Authentication → Sign-in method**
2. Enable:
    - ✅ Google

---

### 6. Enable Firestore Database

1. Go to **Firestore Database**
2. Click **Create database**
3. Select:
    - **Start in test mode** (for development)

4. Choose a region

---

### 7. Firestore Collection Setup

Create a collection:

```
instantChatMsg
```

Documents will be auto-generated when users send messages.

---

## 🔐 Route Protection Logic

The app uses a custom `Protected` component:

- Redirects unauthenticated users to `/`
- Allows access to `/room` only when logged in

---

## 📡 Real-Time Messaging Flow

1. Messages are stored in Firestore
2. `onSnapshot()` listens for updates
3. UI updates instantly without refresh
4. Messages are ordered by `createdAt`

---

## 📌 Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
```

---

## 🚧 Future Improvements

- Typing indicators
- Message timestamps formatting
- Image/file sharing (Firebase Storage)
- User profiles page
- Chat rooms (multiple channels)
- Better error handling & loading states
- Deployment (Vercel / Firebase Hosting)

---

## 🤝 Contributing

Contributions are welcome.

### Steps:

```bash
git checkout -b feature/your-feature
git commit -m "Add feature"
git push origin feature/your-feature
```

Then open a Pull Request.

---

## 📧 Contact

- 📩 Email: [designsolutions1629@gmail.com](mailto:designsolutions1629@gmail.com)
- 🌐 Portfolio: https://pickaxe-and-shovel.vercel.app

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 🧠 Learning Note

This project emphasizes **learning by building**, focusing on:

- Firebase real-time capabilities
- React state and context patterns
- Clean component architecture

---
