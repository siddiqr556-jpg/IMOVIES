# IMovies – Online Movie Ticket Booking System

## 1. Project Overview

IMovies is a full-stack web-based movie ticket booking application developed to make movie ticket reservations simple and convenient. Users can explore movies, select cities, theatres, showtimes, choose seats, calculate ticket prices, and complete a demonstration booking process.

The project is developed using React.js, Node.js, Express.js, and MongoDB.

## 2. Project Objectives

- Develop a user-friendly movie ticket booking platform.
- Allow users to discover and explore movies.
- Provide city, theatre, and showtime selection.
- Implement interactive seat selection.
- Calculate ticket fares based on seat categories.
- Provide secure user registration and login.
- Store user and booking information in MongoDB.
- Display booking confirmation after the booking process.

## 3. Key Features

- Welcome page and home page.
- Movie browsing and discovery.
- City selection.
- Theatre selection.
- Movie details.
- Show date and time selection.
- Interactive seat layout.
- Available, selected, and booked seat indicators.
- Best Viewing Seats recommendation.
- Automatic ticket fare calculation.
- User registration and login.
- Password hashing.
- JWT-based authentication.
- Simulated UPI payment demonstration.
- Booking confirmation.

## 4. Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication and Security
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS

## 5. Project Structure

```text
iMOVIES/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── Documentation/
│   ├── Phase 1/
│   ├── Phase 2/
│   ├── Phase 3/
│   ├── Phase 4/
│   ├── Phase 5/
│   └── Phase 6/
│
├── .gitignore
└── README.md
```

*Note: The structure is a general overview. Actual project folders and filenames may differ.*

## 6. Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Backend Installation

Open the terminal and navigate to the backend folder.

```bash
cd iMOVIES/backend
npm install
```

Create a `.env` file inside the backend folder.

Add the following configuration with your own values:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm run dev
```

### Step 3: Frontend Installation

Open another terminal.

```bash
cd iMOVIES/frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 7. Application Workflow

1. User opens the IMovies application.
2. User explores the available movies.
3. User selects a preferred city.
4. User chooses a theatre.
5. User selects a movie showtime.
6. User views the available seats.
7. User selects preferred seats.
8. The system calculates the total ticket amount.
9. User signs up or logs in when required.
10. User proceeds through the simulated UPI payment demonstration.
11. The application displays booking confirmation.

## 8. Sample Seat Pricing

| Seat Category | Price |
|---|---:|
| Recliner | ₹300 |
| Sofa | ₹250 |
| First Class | ₹180 |
| Second Class | ₹120 |

*These are sample prices configured for the academic project.*

## 9. Authentication

The application uses user registration and login functionality. Passwords are hashed using bcryptjs, and JWT is used for authentication.

## 10. Database

MongoDB is used to store application data. Mongoose provides database connectivity and schema-based data modelling.

## 11. Project Documentation

The project documentation is divided into six phases:

- Phase 1: Understanding Customer Needs and Identifying the Project Problem.
- Phase 2: Defining System Requirements and Technical Specifications.
- Phase 3: Designing the IMovies Application and Solution Architecture.
- Phase 4: Planning and Organizing IMovies Project Development.
- Phase 5: Implementing the IMovies Application.
- Phase 6: Testing, Validation and Project Acceptance.

## 12. Future Enhancements

- Real payment gateway integration.
- PDF ticket generation with QR codes.
- Booking history.
- Ticket cancellation and refund functionality.
- Email and SMS notifications.
- Administrator dashboard.
- Live theatre and seat availability integration.

## 13. Project Limitations

IMovies is an academic demonstration project. The UPI payment process is simulated and does not involve actual financial transactions. Movie, theatre, showtime, and seat information are based on configured project data and are not connected to live theatre systems.

## 14. Conclusion

IMovies demonstrates the development of a full-stack movie ticket booking application using modern web technologies. It combines movie discovery, authentication, theatre selection, seat booking, fare calculation, and booking confirmation into one application.

The project provides practical experience in frontend development, backend API development, database integration, authentication, and full-stack application development.