# INTELLIhire – AI-Powered Technical Interview Platform

An AI-powered technical interview platform designed to streamline the technical hiring process through automated question generation, candidate answer evaluation, and performance analytics.

INTELLIhire helps candidates practice technical interviews while enabling administrators to assess candidate performance through structured, AI-driven feedback.

---

## 🚀 Overview

Traditional technical interviews require significant interviewer time and often lack consistency in candidate evaluation.

INTELLIhire addresses this problem by combining backend engineering, AI-powered question generation, and automated answer evaluation into a unified platform.

The platform supports two primary roles:

- **Candidate:** Participate in technical interviews, answer questions, and receive AI-generated performance feedback.
- **Admin:** Manage interview questions, generate questions using AI, and monitor candidate performance.

## ✨ Key Features

### 1. Authentication & Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control for Admin and Candidate.

### 2. AI-Powered Question Generation
- Generate technical interview questions using Groq LLM.
- Support structured question generation.
- Validate generated questions before storing them.

### 3. Interview Management
- Create and manage interview questions.
- Fetch questions for interview sessions.
- Store candidate interview attempts.

### 4. AI-Based Answer Evaluation
- Evaluate candidate answers using an LLM.
- Generate structured evaluation results.
- Provide scores, strengths, weaknesses, and improvement feedback.

### 5. Performance Analytics
- Calculate candidate performance summaries.
- Track average evaluation scores.
- Provide administrators with candidate attempt reports.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| AI Integration | Groq LLM API |
| API Testing | Postman |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

```text
              React Frontend
                    |
                    | HTTP Requests
                    v
             Express.js API
                    |
          +---------+---------+
          |         |         |
          v         v         v
     Authentication Interview  AI Services
       (JWT)       Logic      (Groq LLM)
          |         |         |
          +---------+---------+
                    |
                    v
                 MongoDB
                    |
                    v
           Evaluation & Analytics
```

## 🔄 Application Workflow

1. A user registers or logs into the platform.
2. The backend authenticates the user and issues a JWT.
3. The candidate accesses the interview workflow.
4. Interview questions are retrieved or generated using the AI service.
5. Candidate answers are submitted for evaluation.
6. The Groq LLM evaluates the responses.
7. Evaluation results, including scores and feedback, are stored in MongoDB.
8. Administrators can review candidate performance and evaluation summaries.

## 📂 Project Structure

```text
INTELLIhire/
│
├── backend/
│   ├── server.js
│   ├── src/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   └── config/
│   │
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

*Adjust this structure to match the actual folders and files in the repository.*

## ⚙️ Installation & Setup

### Prerequisites

- Node.js
- npm
- MongoDB
- Groq API Key

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd INTELLIhire
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory and configure the environment variables required by the application.

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
```

Use the exact environment variable names expected by your backend configuration.

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server typically runs at:

```text
http://localhost:5173
```

The backend runs on the configured port (currently 5001).

## 🔐 Security Considerations

- Passwords are hashed using bcrypt.
- JWT authentication protects authorized routes.
- Role-based middleware restricts administrative operations.
- Sensitive credentials are maintained in environment variables.
- API keys and `.env` files should never be committed to GitHub.

## 🧠 Engineering Concepts Demonstrated

- RESTful API development
- MVC-style backend organization
- Authentication and authorization
- Database schema design using MongoDB and Mongoose
- Middleware-based request handling
- Third-party LLM API integration
- Prompt-based AI evaluation
- Structured AI responses and validation
- Error handling and API testing

## 🔮 Future Improvements

- Real-time AI-driven interview sessions.
- Advanced coding assessments and execution environments.
- Detailed candidate performance dashboards.
- Interview difficulty customization.
- Improved evaluation consistency and benchmarking.
- Production deployment with monitoring and logging.

## 👨‍💻 Author

**Priyanshu Kumar**

B.Tech – Electronics and Communication Engineering  
National Institute of Technology, Silchar

[GitHub](https://github.com/meetpgat9122-ai) | [LinkedIn](https://www.linkedin.com/in/priyanshu-kumar-b69336276/)

---

*INTELLIhire – Making technical interviews smarter, more structured, and data-driven.*
