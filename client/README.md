# JobInstant – Job Application Tracker

A MERN stack application that helps job seekers manage and track their job applications in one place.

## 1. Features

- User registration and login with JWT authentication.
- Dashboard with job application statistics.
- Add, edit, and delete job applications.
- Track application statuses: Applied, Interview, Offer, Rejected, Accepted, and Withdrawn.
- Search and filter applications.
- Analytics to monitor job search progress.
- Settings to manage user preferences.
- MongoDB integration for data storage.

## 2. Technologies Used

- **Frontend:** React.js, JavaScript, CSS3, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **Authentication:** JWT, bcryptjs
- **Tools:** VS Code, Git, GitHub, Code0 Extension

## 3. Application Architecture

JobInstant follows a client-server architecture.

- **Frontend:** React.js manages the user interface.
- **Backend:** Node.js and Express.js handle APIs and application logic.
- **Database:** MongoDB stores user and application data.
- **Authentication:** JWT protects authenticated API requests.

### Project Structure

```text
JobInstant/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── index.js
│   └── package.json
│
└── README.md
```

## 4. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### Clone Repository

```bash
git clone https://github.com/diksha062302-spec/jobinstant.git
cd jobinstant
```

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

## 5. Run the Application

**Start Backend:**

From the server directory:

```bash
npm run dev
```

Backend: `http://localhost:5000`

**Start Frontend:**

From the client directory:

```bash
npm run dev
```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

Keep both servers running.

## 6. Application Screenshots

### Login Page
![Login Page](image-3.png)

### Dashboard
![Dashboard](image-4.png)

### Applications Page
![Applications Page](image-5.png)

### Analytics Page
![Analytics Page](image-6.png)

## 7. AI Development Experience – Code0

The Code0 VS Code Extension was used as an AI-assisted development tool during the development of JobInstant.

It helped with understanding the project, developing components, reviewing backend logic, and debugging issues.

All suggestions were reviewed and relevant changes were independently verified through code inspection and application testing.

**Extension:** [Code0 – VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=frigga.code0)

## 8. Code0 Development Activities

The following activities describe the use of Code0 during development.

### Activity 1 – Project Understanding
- **Task:** Understanding the project architecture and application flow.
- **Code0 Assistance:** Helped explore the frontend and backend structure.
- **Outcome:** Better understanding of the application architecture.

![Code0 Activity 1](screenshots/code0-1.png)

### Activity 2 – React Component Development
- **Task:** Working on React components.
- **Code0 Assistance:** Helped explore component implementation approaches.
- **Outcome:** Improved frontend implementation.

![Code0 Activity 2](screenshots/code0-2.png)

### Activity 3 – Backend API Development
- **Task:** Working with backend APIs and database integration.
- **Code0 Assistance:** Helped review API implementation.
- **Outcome:** Improved backend understanding.

![Code0 Activity 3](screenshots/code0-3.png)

### Activity 4 – Debugging
- **Task:** Investigating application errors.
- **Code0 Assistance:** Helped analyze errors and possible fixes.
- **Outcome:** Resolved development issues.

![Code0 Activity 4](screenshots/code0-4.png)

### Activity 5 – Code Review
- **Task:** Reviewing code quality and structure.
- **Code0 Assistance:** Helped identify possible improvements.
- **Outcome:** Improved code readability and maintainability.

![Code0 Activity 5](screenshots/code0-5.png)

## 9. Testing

The following application workflows were tested:

- User registration and login.
- Adding, editing, and deleting applications.
- Updating application statuses.
- Searching and filtering applications.
- Database persistence.
- Frontend and backend integration.

## Author

**Diksha Waghmode**

Computer Engineering Student

[GitHub Profile](https://github.com/diksha062302-spec)
