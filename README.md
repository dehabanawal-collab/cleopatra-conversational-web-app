

# Cleopatra – Conversational Web Application

## Project Overview

Cleopatra is an interactive web application that allows users to travel back to Ancient Egypt and learn about the life, history and legacy of Cleopatra VII.

Users can explore an interactive historical timeline and communicate with Cleopatra through a chatbot. The application also includes an interactive quiz to test users' knowledge.

## Main Features

- **Welcome Page:** Introduces visitors to the Cleopatra experience.
- **Time Travel:** Plays a video to introduce the journey to Ancient Egypt.
- **Introduction:** Allows visitors to enter their name.
- **Main Menu:** Provides access to the application's main features.
- **Historical Timeline:** Displays important events from Cleopatra's life.
- **Chatbot:** Allows users to ask questions and receive responses from Cleopatra.
- **Quiz:** Tests users' knowledge through an interactive challenge.
- **Ending Page:** Concludes the visitor's journey.

## Technologies Used

### Frontend
- React
- JavaScript
- CSS
- Vite

### Backend
- Node.js
- Express.js
- JSON knowledge base

### Documentation
- JSDoc

## Project Architecture

The application uses a frontend and backend structure.

- **Frontend:** Displays the user interface and handles user interactions.
- **Backend:** Processes chatbot messages and quiz requests.
- **Data:** JSON files store Cleopatra's knowledge, conversation information and quiz questions.

```text
cleopatra-conversational-web-app/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── App.jsx
│       └── main.jsx
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── data/
│   └── server.js
├── docs/
├── jsdoc.json
├── package.json
└── README.md
```

## Code Documentation

The project uses JSDoc to document its main frontend and backend modules.

### Frontend Modules

- {@link module:frontend/App|App}
- {@link module:frontend/main|Main}
- {@link module:frontend/components/ChatInput|ChatInput}
- {@link module:frontend/components/ChatMessage|ChatMessage}
- {@link module:frontend/components/Header|Header}
- {@link module:frontend/components/Navbar|Navbar}
- {@link module:frontend/pages/Chatbot|Chatbot}
- {@link module:frontend/pages/Ending|Ending}
- {@link module:frontend/pages/Introduction|Introduction}
- {@link module:frontend/pages/MainMenu|MainMenu}
- {@link module:frontend/pages/TimeLine|TimeLine}
- {@link module:frontend/pages/TimeTravel|TimeTravel}
- {@link module:frontend/pages/Welcome|Welcome}

### Backend Modules

- {@link module:backend/controllers/chatController|Chat Controller}
- {@link module:backend/routes/chatRoutes|Chat Routes}
- {@link module:backend/routes/quizRoutes|Quiz Routes}
- {@link module:backend/server|Server}
- {@link module:backend/services/chatService|Chat Service}
- {@link module:backend/services/chatbot|Chatbot}
- {@link module:backend/services/quizService|Quiz Service}

## Installation and Setup

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

Open another terminal and run:

```bash
cd frontend
npm install
```

### 3. Start the Backend

From the project root:

```bash
node backend/server.js
```

The backend runs on:

`http://localhost:4000`

### 4. Start the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Vite will provide a local URL to open the application.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/chat` | Sends a message to Cleopatra's chatbot. |
| GET | `/api/quiz/start` | Starts a quiz and retrieves questions. |
| POST | `/api/quiz/answer` | Checks a submitted quiz answer. |

## Generate Documentation

From the project root, run:

```bash
npm run docs
```

The generated documentation will be saved in the `docs` folder.

Open `docs/index.html` in a browser to view the documentation.

## Project Repository

[Cleopatra Conversational Web Application – GitHub](https://github.com/dehabanawal-collab/cleopatra-conversational-web-app)
