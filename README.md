# FindIt – College Lost & Found Portal

FindIt is a MERN stack web application that helps college students report, search, and manage lost and found items within their campus.

The platform provides a simple interface for students to post lost or found items, view reported items, search for specific belongings, and update the status when an item is recovered.

## Features

- Report lost and found items.
- Create, view, update, and delete item reports.
- Search items by name, description, and location.
- Filter reports by item type and status.
- Update item status between Open and Resolved.
- Validate user input, including email addresses.
- Store item information in MongoDB Atlas.
- Responsive and user-friendly interface.

## Technology Stack

**Frontend:** React.js, Axios, HTML, CSS

**Backend:** Node.js, Express.js, Mongoose

**Database:** MongoDB Atlas

**Development Tools:** Visual Studio Code, Git, GitHub, GitHub Copilot CLI / Code0

## Project Structure

    FindIt/
    ├── backend/
    │   ├── models/
    │   │   └── Item.js
    │   ├── routes/
    │   │   └── itemRoutes.js
    │   ├── server.js
    │   └── package.json
    │
    ├── frontend/
    │   ├── src/
    │   │   ├── services/
    │   │   ├── App.jsx
    │   │   └── App.css
    │   └── package.json
    │
    ├── screenshots/
    ├── .github/
    ├── .gitignore
    └── README.md

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

    git clone https://github.com/Yashwanth4646/FindIt-College-Lost-and-Found.git
    cd FindIt

### 2. Configure the Backend

    cd backend
    npm install

Create a `.env` file inside the backend folder:

    PORT=5000
    MONGODB_URI=your_mongodb_connection_string

Replace the placeholder with your MongoDB Atlas connection string.

Start the backend:

    npm run dev

### 3. Configure the Frontend

Open another terminal:

    cd frontend
    npm install
    npm run dev

Open the local URL displayed by Vite in your browser.

## API Endpoints



The backend provides the following REST API endpoints:

**1. GET – `/api/items`**
- Retrieves all reported lost and found items.

**2. GET – `/api/items/:id`**
- Retrieves a specific item using its ID.

**3. POST – `/api/items`**
- Creates a new lost or found item report.

**4. PUT – `/api/items/:id`**
- Updates an existing item report or its status.

**5. DELETE – `/api/items/:id`**
- Deletes an item report.

## Input Validation and Error Handling

- Validates required fields.
- Checks email address format.
- Enforces field length restrictions.
- Restricts accepted fields during create and update operations.
- Returns appropriate validation errors.
- Handles database errors without exposing internal error details.

## Testing

The following functionality was manually tested:

- Creating lost and found reports.
- Retrieving and displaying reports.
- Editing existing reports.
- Deleting reports.
- Searching and filtering items.
- Updating Open and Resolved statuses.
- Rejecting invalid email addresses.

Frontend quality checks:

    npm run lint
    npm run build

Both commands completed successfully during development.

## Code0 / GitHub Copilot Activities

The following development activities were performed with Code0 / GitHub Copilot assistance:

1. Reviewed the project structure, backend APIs, frontend implementation, and potential security issues.
2. Created repository-specific Copilot instructions.
3. Corrected backend dependency configuration.
4. Fixed frontend ESLint issues.
5. Improved backend input validation and API error handling.

## Future Improvements

- Student authentication and authorization.
- Image uploads for lost and found items.
- Pagination and server-side search.
- Email notifications when matching items are reported.
- Deployment for public access.

## Author

Developed as a college project using the MERN stack.

## Application Screenshots

### Homepage
![FindIt Homepage](screenshots/homepage-top.png)

![FindIt Homepage - Bottom Section](screenshots/homepage-bottom.png)

### Report Item Form
![Report Item Form](screenshots/report-form.png)

### Lost and Found Item Listings
![Item Listings](screenshots/item-listings.png)

### Search and Filters
![Search and Filters](screenshots/search-filters.png)

### Email Validation
![Email Validation](screenshots/email-validation.png)