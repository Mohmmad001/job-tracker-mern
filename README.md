# 💼 TrackMyApply

**Keeping job applications organized, because remembering where I applied is apparently a full-time job.**

TrackMyApply is a full-stack web application that helps users manage and track their job applications in one place. Instead of keeping everything in spreadsheets or relying on memory, users can organize their applications and update their status whenever something changes.

🔗 **Live Demo:** https://trackmyapply.netlify.app/

📘 **API Documentation:** https://job-tracker-mern-u1ay.onrender.com/api-docs/

## ✨ Features

- **User Authentication:** Register and log in securely.
- **Password Hashing:** User passwords are hashed using bcrypt.
- **JWT Authentication:** Secure authentication using JSON Web Tokens.
- **Protected Routes:** Only authenticated users can access protected resources.
- **Personal Job Applications:** Each user can manage their own applications.
- **Create Applications:** Add a new job with its company and position.
- **View Applications:** Display saved job applications.
- **Edit Applications:** Update job details and application status.
- **Delete Applications:** Remove applications you no longer need.
- **Application Status:** Track each application using:
  - 🟡 Pending
  - 🟢 Accepted
  - 🔴 Declined
- **API Documentation:** Explore and test backend endpoints using Swagger UI.
- **Reusable React Components:** Dynamic forms and reusable UI components.

## 🛠️ Tech Stack

| Frontend | Backend | Database |
|---|---|---|
| React | Node.js | MongoDB |
| React Router | Express.js | Mongoose |
| CSS | JWT | |
| JavaScript | bcrypt | |
| | Swagger UI | |

## 📘 API Documentation

TrackMyApply provides interactive API documentation using **Swagger UI**.

You can access the documentation here:

https://job-tracker-mern-u1ay.onrender.com/api-docs/

The documentation allows developers to:

- Explore available API endpoints.
- View HTTP methods and request parameters.
- See example request bodies and responses.
- Understand JWT authentication requirements.
- Test API requests directly through Swagger UI.

To test protected endpoints, register or log in to obtain a JWT token, then use the **Authorize** button in Swagger UI to authenticate your requests.

## 📂 Project Structure

```text
job-tracker-mern/
├── front-end/
│   ├── src/
│   └── ...
│
├── back-end/
│   ├── controller/
│   ├── model/
│   ├── routes/
│   ├── middleware/
│   ├── swagger.js
│   └── ...
│
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Mohmmad001/job-tracker-mern.git
cd job-tracker-mern
```

### 2. Set up the backend

```bash
cd back-end
npm install
```

Create a `.env` file in the backend directory and add your environment variables:

```env
PORT=5000
MONGO_URI1=your_mongodb_connection_string
JWT_SECERET=your_secret_key
JWT_LIFETIME=30d
```

Start the backend:

```bash
npm start
```

The backend will run at:

`http://localhost:5000`

Access the local API documentation at:

`http://localhost:5000/api-docs`

### 3. Set up the frontend

Open another terminal:

```bash
cd front-end
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

> Make sure your environment variable names and npm scripts match your actual backend and frontend configuration.

## 📸 Screenshots

<img width="1906" height="925" alt="TrackMyApply screenshot" src="https://github.com/user-attachments/assets/eddf545c-4faf-4abe-9770-e27c63ab47ac" />

## 🔮 Future Improvements

- Search and filter job applications.
- Dashboard with application statistics.
- More detailed job information.
- Improved responsive design.
- Additional application tracking features.

## 👨‍💻 Author

**Mohammad Naser**

GitHub: [@Mohmmad001](https://github.com/Mohmmad001)

---

*If you find a bug, congratulations! You've discovered a new feature I haven't implemented yet. 🐛*
