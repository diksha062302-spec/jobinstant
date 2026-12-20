# JobInstant - Premium Job Application Tracker

A MERN stack job application tracking application with a premium dark theme featuring dark purple (#7928ca) and dark pink (#e83e8c) colors, smooth animations, and responsive design.

## Setup

### Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher
- MongoDB Atlas account with a cluster created

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/jobinstant.git
cd jobinstant
```

2. Install dependencies for both client and server:
```bash
# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

3. Set up environment variables:

**Server (.env file in server directory):**
```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xyz.mongodb.net/jobinstant?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=dh02_JobInstant_SecureKey_9284!Ab
```

**Client (.env file in client directory):**
```
# No environment variables needed for client
```

4. Start both servers:
```bash
# Start server (in server directory)
npm run dev

# Start client (in client directory)
npm run dev
```

The application will be available at http://localhost:3000

## Features

### User Authentication
- Register/Signup with email and password
- Login with email and password
- JWT token authentication (7-day expiry)
- Protected routes and logout functionality
- Persistent auth state using localStorage

### Core Functionality
- **Dashboard**: Overview of application statistics and recent applications
- **Applications**: Create, read, update, and delete job applications
- **Analytics**: View statistics including response rates and status distribution
- **Settings**: Manage profile information and preferences

### Integration Features
- All frontend features connect to real MongoDB data through existing APIs
- Search functionality with filters (company, role, location)
- Status filtering (Applied, Interview, Offer, Rejected, Accepted, Withdrawn)
- Date range filtering for application history
- Responsive design that works on mobile devices

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login to existing account

### Application Endpoints (Protected)
- `GET /api/applications` - Get all applications for logged-in user
- `GET /api/applications/:id` - Get single application
- `POST /api/applications` - Create new application
- `PUT /api/applications/:id` - Update application
- `DELETE /api/applications/:id` - Delete application
- `PATCH /api/applications/:id/status` - Update application status

### Authentication Middleware
- All application routes require a valid JWT token in the `Authorization: Bearer <token>` header

## Architecture

- **Frontend**: React with Vite, Axios for API calls, React Router for navigation
- **Backend**: Node.js with Express, MongoDB Atlas for data storage
- **Authentication**: JWT tokens with 7-day expiry
- **Styling**: Custom dark theme with gradient effects and smooth animations

## Testing

No automated test suite is currently configured. Manual testing of all major workflows is recommended:

1. Register a new user
2. Log in and access the dashboard
3. Add, edit, and delete applications
4. Test search and filter functionality
5. Verify analytics display correct data
6. Test logout functionality
7. Verify responsive behavior on mobile devices

## Notes

- The application uses the premium dark theme with dark purple (#7928ca) and dark pink (#e83e8c) as specified
- All frontend features are now wired to real MongoDB data
- JWT token handling is implemented with Axios interceptors
- Protected routes and logout functionality are fully implemented