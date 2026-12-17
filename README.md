# Event Express – Event Planning & Vendor Booking Platform

**Plan Your Perfect Event Within Budget**

Event Express is an event planning and vendor discovery platform designed to help users organize weddings, birthday parties, corporate events, engagements, baby showers, and anniversaries. It allows users to explore vendors, compare services, filter options according to their budget and location, and manage event bookings through a simple interface.

The platform focuses on making event planning easier, more organized, and budget-friendly.

---

## Project Overview

Planning an event involves finding suitable vendors, comparing prices, managing bookings, and staying within a fixed budget. Event Express provides a centralized platform where users can explore event services and discover vendors based on their requirements.

Users can browse different event categories, explore vendor profiles, view ratings and galleries, calculate their event budget, and proceed through a booking and payment demonstration.

The project also includes a Node.js and Express backend that provides REST API endpoints for vendor information, user authentication, bookings, payments, and contact form submissions.

## Key Features

### 1. Event Discovery
- Explore different event categories.
- Browse weddings, birthday parties, corporate events, engagements, baby showers, and anniversaries.
- Discover vendors suitable for different occasions.

### 2. Vendor Management
- Browse available event vendors.
- View vendor profiles and service descriptions.
- Explore vendor image galleries.
- Check ratings, reviews, contact details, and estimated pricing.

### 3. Smart Budget Calculator
- Enter the estimated event budget.
- Select an event category and city.
- Filter vendors according to budget and service category.
- Find vendors that match the selected requirements.

### 4. Vendor Booking
- Select a preferred vendor.
- Enter event date, time, and venue details.
- Add additional event requirements.
- Review booking information and estimated costs.

### 5. Payment Interface
- Payment interface supporting Card, UPI, and Net Banking options.
- Booking confirmation interface.
- Booking reference generation in the frontend demonstration.

*Note: Payment processing in the current frontend is simulated. It is not connected to a real payment gateway.*

### 6. User Interface
- Login and signup interfaces.
- Home page with featured vendors.
- Event discovery section.
- Vendor listing and detail pages.
- My Bookings section.
- Contact page.
- Responsive navigation and interactive elements.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality and interactions |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| JSON | Vendor data and file-based storage |
| Font Awesome | Icons and visual elements |
| Google Fonts | Typography |
| npm | Package and dependency management |

## System Architecture

Event Express follows a client-server architecture.

### Frontend
The frontend provides the user interface and interactive event planning features.

- HTML5 structures the website.
- CSS3 manages layouts, styling, and responsiveness.
- JavaScript handles navigation, vendor filtering, budget calculations, booking demonstrations, and interface interactions.

### Backend
The backend is developed using Node.js and Express.js.

It provides REST API endpoints for:
- Vendor information and filtering.
- User registration and login.
- Booking creation and cancellation.
- Payment records.
- Contact form submissions.

### Data Storage
The backend uses JSON files for data storage.

Vendor information is provided through `vendors.json`. Additional JSON files for users, bookings, payments, and contact submissions are created when the corresponding backend operations are performed.

## Project Workflow

1. **Explore Events:** Users browse available event categories.
2. **Find Vendors:** Users explore vendor profiles and available services.
3. **Apply Filters:** Vendors are filtered according to city, category, and budget.
4. **Calculate Budget:** Users enter their estimated budget to find suitable vendors.
5. **Select Vendor:** Users choose a vendor based on their requirements.
6. **Book Event:** Users provide event details such as date, time, and location.
7. **Payment Demonstration:** Users proceed through the payment interface.
8. **Booking Confirmation:** The frontend displays booking details and a confirmation reference.

## Project Structure

```text
event-express/
│
├── data/
│   └── vendors.json
│
├── index.html
├── styles.css
├── app.js
├── server.js
├── package.json
├── package-lock.json
│
└── README.md
```

### File Description

| File | Description |
|---|---|
| `index.html` | Main website structure and page layouts |
| `styles.css` | Website styling, animations, and responsive design |
| `app.js` | Frontend interactions and application logic |
| `server.js` | Node.js and Express backend server |
| `package.json` | Project dependencies and npm scripts |
| `data/vendors.json` | Vendor information and details |
| `README.md` | Project documentation |

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js (v14 or above)
- npm (Node Package Manager)
- Visual Studio Code or another code editor
- Modern web browser

### Step 1: Clone the Repository

```bash
git clone <your-github-repository-url>
```

### Step 2: Navigate to the Project Directory

```bash
cd event-express
```

### Step 3: Install Dependencies

```bash
npm install
```

This installs the required dependencies, including Express and CORS.

### Step 4: Start the Backend Server

```bash
npm start
```

The server will start at:

```text
http://localhost:3000
```

### Step 5: Open the Application

Open the following URL in your browser:

```text
http://localhost:3000
```

The Express server serves the frontend files and provides access to the backend API.

### Development Mode

To run the server with automatic restarting during development:

```bash
npm run dev
```

*Note: This command uses Nodemon, which is listed as a development dependency.*

## Application Pages

| Page | Description |
|---|---|
| Home | Introduction, featured events, and vendors |
| Login / Signup | User authentication interface |
| Events | Browse different event categories |
| Vendors | Explore and filter event vendors |
| Vendor Details | View vendor profiles, galleries, and services |
| Budget Calculator | Find vendors according to budget and location |
| Booking | Enter event and booking details |
| Payment | View payment options and payment demonstration |
| Confirmation | Display booking confirmation |
| My Bookings | View booking information |
| Contact | Contact form and support information |

## REST API Endpoints

The Express backend provides the following API endpoints:

### Vendor APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/vendors` | Retrieve all vendors |
| GET | `/api/vendors/:id` | Retrieve a specific vendor |

Vendor filtering supports:
- City
- Category
- Maximum budget

Example:

```text
GET /api/vendors?city=Mumbai&budget=50000
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |

### Booking APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/bookings` | Retrieve bookings |
| POST | `/api/bookings` | Create a booking |
| PATCH | `/api/bookings/:id/cancel` | Cancel a booking |

### Payment API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/payments` | Create a payment record and update booking status |

### Contact API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/contact` | Submit a contact message |

*Note: These are backend API endpoints. The current frontend interactions are primarily implemented using local JavaScript demo logic and are not yet integrated with all backend endpoints.*

## Supported Event Categories

- Weddings
- Birthday Parties
- Corporate Events
- Engagements
- Baby Showers
- Anniversaries

## Supported Cities

The platform includes vendor filtering for the following Maharashtra cities:

- Mumbai
- Pune
- Nagpur
- Nashik
- Thane
- Aurangabad
- Kolhapur

## Vendor Categories

- Photographers
- Decorators
- Caterers
- DJ & Music
- Makeup Artists
- Wedding Planners

## Advantages

- Provides a centralized platform for event planning.
- Simplifies vendor discovery and comparison.
- Helps users find vendors according to their budget.
- Offers multiple event categories and vendor services.
- Provides an organized booking interface.
- Uses a separate backend with REST API support.
- Uses JSON-based file storage without requiring a database server.

## Current Limitations

- The frontend authentication is currently a demonstration.
- Frontend booking and payment operations are simulated and are not fully integrated with the backend APIs.
- Payment gateway integration is not implemented.
- Backend user passwords are currently stored as plain text and require secure password hashing before production use.
- JSON file storage is suitable for this demonstration but is not designed for high-concurrency production workloads.

## Future Enhancements

- Integrate MongoDB for scalable and persistent data management.
- Implement secure user authentication using password hashing and session or token-based authentication.
- Connect frontend operations with backend REST APIs.
- Integrate a real payment gateway.
- Add vendor registration and vendor dashboard functionality.
- Implement real-time vendor availability checking.
- Add booking notifications through email or SMS.
- Introduce an admin dashboard for managing users, vendors, and bookings.
- Deploy the application to a cloud hosting platform.

## Learning Outcomes

Through this project, we gained practical experience in:

- Frontend development using HTML, CSS, and JavaScript.
- Backend development using Node.js and Express.js.
- Designing and developing REST APIs.
- Client-server communication.
- Managing application data using JSON files.
- Implementing dynamic vendor filtering.
- Developing interactive booking workflows.
- Organizing a full-stack web application.

## Conclusion

Event Express aims to simplify event planning by bringing event discovery, vendor selection, budget calculation, and booking interfaces together in one platform.

The project demonstrates the development of a web-based event planning application using HTML, CSS, JavaScript, Node.js, and Express.js. It provides a foundation for future enhancements such as database integration, secure authentication, real payment processing, and real-time vendor management.

---

**Project Name:** Event Express  
**Project Type:** Event Planning and Vendor Booking Platform  
**Frontend:** HTML, CSS, JavaScript  
**Backend:** Node.js, Express.js  
**Data Storage:** JSON File-Based Storage  
**License:** ISC
