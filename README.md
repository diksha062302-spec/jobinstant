# JobInstant – MERN Job Application Tracker

## 1. Project Description

JobInstant is a MERN stack application that helps users manage their job applications in one place. Users can register, log in, add applications, update details, track statuses, and search or filter records.

## 2. Features

- User Signup and Login with JWT authentication.
- Dashboard to manage job applications.
- Add, update and delete applications.
- Track statuses: Applied, Interview, Offer, Rejected,   Accepted and Withdrawn.
- Search and filter applications.
- Application analytics.
- Responsive user interface.
- Basic error handling and validation.

## 3. Technologies Used

1.Frontend: React.js, JavaScript, HTML, CSS, Vite, Axios.
2.Backend: Node.js, Express.js, REST APIs.
3.Database: MongoDB, MongoDB Atlas, Mongoose.
4.Authentication: JWT, bcryptjs.
5.Tools: VS Code, Code0, Git, GitHub.

## 4. Application Architecture

React Frontend
      |
    Axios
      |
Express + Node.js
      |
    Mongoose
      |
   MongoDB Atlas

- React handles the user interface.
- Express and Node.js handle API requests.
- Mongoose connects the backend with MongoDB.
- MongoDB stores user and application data.

## 5. Project Folder Structure

docs/
└── screenshot/
    ├── login.png
    ├── dashboard.png
    ├── application.png
    ├── analytics.png
    └── code0/
        ├── code0-1.png
        ├── code0-2.png
        ├── code0-3.png
        └── code0-4.png

## 6. Setup and Installation

**Prerequisites:** Node.js, npm, Git and MongoDB Atlas.

Clone the repository:

```bash
git clone https://github.com/diksha062302-spec/jobinstant.git
cd jobinstant
```

Install dependencies:

```bash
cd client
npm install
```

Open another terminal:

```bash
cd server
npm install
```

## 7. Run the Application

**Backend:**

```bash
cd server
npm run dev
```

Backend URL: `http://localhost:5000`

**Frontend (new terminal):**

```bash
cd client
npm run dev
```

Frontend URL: `http://localhost:5173`

Open the frontend URL in your browser.

## 8. Screenshots and Demonstration

### Application Screenshots

![Login Page](docs/screenshot/login.png)

![Dashboard](docs/screenshot/dashboard.png)

![application](docs/screenshot/application.png)

![analytics](docs/screenshot/analytics.png)

### Code0 Proof

![Code0 Proof 1](docs/screenshot/code0/code0-1.png)

![Code0 Proof 2](docs/screenshot/code0/code0-2.png)

![Code0 Proof 3](docs/screenshot/code0/code0-3.png)

![Code0 Proof 4](docs/screenshot/code0/code0-4.png)

**GitHub:** https://github.com/diksha062302-spec/jobinstant

**Live Demo:** Not currently available. Run locally using the instructions above.

## ## 9. Testing and Debugging
1.User Signup: Verified successful user registration.
2.User Login: Checked successful authentication.
3.Invalid Login: Verified appropriate error messages.
4.Add Application: Checked whether new applications are saved.
5.Update Application: Verified application details are updated.
6.Delete Application: Checked successful deletion.
7.Search and Filter: Verified relevant applications are displayed.
8.Database Connection: Checked successful MongoDB connection.

**Known Limitations:**
- MongoDB Atlas connection requires internet access.
- A valid database configuration is required.
- The application focuses on core job tracking features.

## 10. AI Development Experience – Code0

Code0 VS Code Extension was used during development for project understanding, component implementation, API integration, debugging and UI improvements.

Code suggestions were reviewed and the implemented features were tested independently.

## 11. Specific Code0 Development Activities

### 1. Project Understanding
- **Code0:** Assisted in understanding project structure.
- **Verification:** Reviewed frontend and backend files.
- **Outcome:** Understood the application architecture.

### 2. Authentication
- **Code0:** Assisted with Login, Signup and JWT integration.
- **Verification:** Tested valid and invalid login workflows.
- **Outcome:** Implemented authentication functionality.

### 3. Backend and Database
- **Code0:** Assisted with Express APIs and MongoDB integration.
- **Verification:** Checked server and database connection.
- **Outcome:** Connected backend with MongoDB.

### 4. CRUD and Search
- **Code0:** Assisted with application CRUD, search and filtering.
- **Verification:** Tested adding, updating, deleting and filtering records.
- **Outcome:** Implemented job application management.

### 5. Debugging and UI
- **Code0:** Assisted with debugging and UI improvements.
- **Verification:** Ran the application and checked affected workflows.
- **Outcome:** Improved usability and resolved development issues.

## 12. GitHub Repository

**Project:** JobInstant

**Repository:** https://github.com/diksha062302-spec/jobinstant

## 13. Author

Diksha Waghmode
Computer Engineering Student  
Dr. D. Y. Patil Institute of Technology, Pimpri-Chinchwad

**GitHub:** https://github.com/diksha062302-spec