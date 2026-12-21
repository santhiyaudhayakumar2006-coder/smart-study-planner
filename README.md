# Smart Study Planner – MERN Stack

## 1. Project Overview

Smart Study Planner is a full-stack web application developed using the MERN Stack. It helps students organize their study schedules, manage study sessions, track daily progress, and monitor reminders.

This project was developed as part of the HCL GUVI MERN Stack Mini Project.

## 2. Project Objectives

- Help students organize their study schedules.
- Manage study sessions efficiently.
- Track daily study progress.
- Monitor study reminders.
- Maintain individual student accounts securely.

## 3. Features

- Student Registration and Login
- Secure authentication using JWT
- Password hashing using bcryptjs
- Add, Edit and Delete Study Sessions
- View individual student study sessions
- Mark sessions as Completed or Pending
- Study date and reminder time management
- Due Now and Overdue reminder labels
- Daily study progress summary
- Protected routes and user-specific data access

## 4. Technology Stack

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript
- Vite
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs

### Development Tools
- Visual Studio Code
- Postman
- Git and GitHub

## 5. Project Folder Structure

```text
Smart Study Planner/
│
├── README.md
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── SessionForm.jsx
│   │   ├── components/
│   │   ├── context/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   └── package.json
│
└── server/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── server.js
    ├── .env
    └── package.json
```

## 6. Installation and Setup

### Step 1: Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Backend Setup

```bash
cd server
npm install
npm run dev
```

### Step 3: Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

## 7. Environment Variables

Create `.env` files in the client and server folders.

### Client .env

```env
VITE_API_URL=http://localhost:5000/api
```

### Server .env

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Never upload actual passwords, MongoDB credentials, JWT secrets or `.env` files to GitHub.

## 8. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/study | Get study sessions |
| POST | /api/study | Create session |
| PUT | /api/study/:id | Update session |
| DELETE | /api/study/:id | Delete session |

## 9. Testing

Backend APIs were tested using Postman.

Frontend testing includes:

- Registration and Login
- Dashboard access
- Creating study sessions
- Editing study sessions
- Deleting study sessions
- Marking sessions Completed and Pending
- Checking Due Now reminder label
- Verifying study progress summary

## 10. Project Objective

The main objective is to help students develop effective study habits through organized scheduling, reminder tracking, and daily progress monitoring.

## 11. Future Enhancements

- Weekly and monthly study reports
- Improved progress analytics
- Enhanced study planning features

## 12. Conclusion

The Smart Study Planner successfully demonstrates a full-stack web application using the MERN Stack. It provides students with an organized platform to manage study sessions, track completion status, and monitor their daily study activities.

## 13. Author

Developed as part of the HCL GUVI MERN Stack Mini Project.