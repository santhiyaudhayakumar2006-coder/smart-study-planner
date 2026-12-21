# Smart Study Planner

A Full-Stack MERN Application for Smart Study Management

## 🚀 Live Demo

**Live Website:** https://smart-study-planner-m13y.vercel.app

**GitHub Repository:** https://github.com/santhiyaudhayakumar2006-coder/smart-study-planner

---

## 📌 1. Project Overview

Smart Study Planner is a full-stack web application developed using the MERN Stack. It is designed to help students plan their studies, organize study schedules, manage study sessions, track daily progress, and stay consistent with their learning goals.

The application provides a user-friendly interface that makes study management simple, organized, and efficient.

This project was developed as part of the **HCL GUVI MERN Stack Mini Project**.

## 🎯 2. Project Objectives

- To help students organize their daily study schedules.
- To manage study sessions efficiently.
- To monitor study progress and productivity.
- To provide a simple and user-friendly platform.
- To improve time management and learning consistency.

## ✨ 3. Key Features

- **User Authentication:** Secure user registration and login.
- **Study Schedule Management:** Organize and manage study plans.
- **Study Session Management:** Create and manage study sessions.
- **Progress Tracking:** Monitor learning activities and progress.
- **Dashboard:** View study-related information in one place.
- **Responsive Interface:** Access the application through different screen sizes.

## 🛠️ 4. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| CSS | Styling and responsive design |
| JavaScript | Application functionality |
| Node.js | Backend runtime |
| Express.js | Backend API development |
| MongoDB Atlas | Database |
| Mongoose | Database management |
| JWT | Authentication |
| Git & GitHub | Version control and source code management |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## 📁 5. Project Structure

```text
Smart-Study-Planner/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   │   └── Authcontext.jsx
│   │   ├── pages/
│   │   │   └── sessionform.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ 6. Installation and Setup

Follow these steps to run the project locally.

### Step 1: Clone the Repository

```bash
git clone https://github.com/santhiyaudhayakumar2006-coder/smart-study-planner.git
```

### Step 2: Navigate to the Project Folder

```bash
cd smart-study-planner
```

### Step 3: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 4: Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

## 🔐 7. Environment Variables

Create a `.env` file inside the `server` folder and configure the required backend environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

**Note:** Replace the placeholder values with your own configuration. Never upload secret keys or database credentials to GitHub.

## ▶️ 8. Running the Application

### Start the Backend

Open a terminal:

```bash
cd server
npm run dev
```

### Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the local development URL displayed in the frontend terminal, usually:

```text
http://localhost:5173
```

## 🌐 9. Deployment

The application is deployed using the following platforms:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

The deployed frontend communicates with the backend through the configured API URL.

## 🔮 10. Future Enhancements

- Smart study recommendations.
- Advanced progress analytics.
- Calendar-based study planning.
- Improved reminder functionality.
- Additional dashboard insights.

## 🎓 11. Learning Outcomes

Through this project, I gained practical experience in:

- Developing a full-stack web application using the MERN Stack.
- Building responsive user interfaces with React.
- Creating backend APIs using Node.js and Express.js.
- Connecting applications with MongoDB Atlas.
- Implementing user authentication.
- Managing source code using Git and GitHub.
- Deploying frontend and backend applications.

## 🏁 12. Conclusion

Smart Study Planner provides a simple and effective solution for students to organize their study activities and monitor their learning progress. Developing this application helped me strengthen my full-stack development skills and gain practical experience in building and deploying a real-world web application.

## 👩‍💻 Author

**Developed as part of the HCL GUVI MERN Stack Mini Project.**

**Project:** Smart Study Planner  
**Repository:** https://github.com/santhiyaudhayakumar2006-coder/smart-study-planner  
**Live Application:** https://smart-study-planner-m13y.vercel.app