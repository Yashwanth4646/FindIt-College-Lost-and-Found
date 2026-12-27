# Repository Overview

FindIt is a college lost-and-found application split into a separate Vite/React frontend and Express/MongoDB backend.

- `frontend/` is the only web application. `frontend/src/App.jsx` owns the page UI and the item CRUD/filter state; `frontend/src/services/api.js` is the shared Axios client.
- `backend/` is a CommonJS Node/Express API. `backend/server.js` connects to MongoDB and mounts routes; `backend/routes/itemRoutes.js` implements HTTP operations; `backend/models/Item.js` defines the Mongoose document contract.
- The frontend calls the REST API at `/api/items`; the backend has no separate service-layer abstraction.

# Setup and Commands

Install dependencies independently in both packages:

```powershell
cd C:\Users\yashw\FindIt\backend
npm install
cd C:\Users\yashw\FindIt\frontend
npm install
```

Run the two processes in separate terminals:

```powershell
# Backend, http://localhost:5000
cd C:\Users\yashw\FindIt\backend
npm run dev

# Frontend, Vite dev server
cd C:\Users\yashw\FindIt\frontend
npm run dev
```

The backend requires `MONGODB_URI` and optionally accepts `PORT` (default `5000`) in `backend/.env`. The frontend currently uses a hard-coded Axios base URL of `http://localhost:5000/api/items`; keep frontend and backend behavior aligned if that URL or the backend port changes.

Frontend checks:

```powershell
cd C:\Users\yashw\FindIt\frontend
npm run build
npm run lint
npm run lint -- src/App.jsx
```

The final `npm run lint -- src/App.jsx` form is for linting one file; substitute another source path as needed.

Backend: `npm start` runs `server.js` directly and `npm run dev` runs it through Nodemon. There is no backend test, test runner, or lint script configured. There is also no frontend test script in the package configuration.

# Architecture and Data Flow

- `POST /api/items` creates an item.
- `GET /api/items` returns items sorted newest first.
- `GET /api/items/:id` retrieves one item.
- `PUT /api/items/:id` updates fields and validates Mongoose validators.
- `DELETE /api/items/:id` removes an item.
- `PUT /api/items/:id` is also used by the frontend for the `Open`/`Resolved` status toggle.

The Mongoose `Item` fields are the source of truth for item validation and enum values: `itemName`, `description`, `category`, `type`, `location`, `date`, `contactName`, `contactEmail`, and `status`. Keep frontend form options and API behavior synchronized with the model's category, type, and status enums. The model also supplies `createdAt` and `updatedAt` timestamps.

The frontend is currently one large React component rather than a routed multi-page application. `App` performs fetching, CRUD, editing, status changes, text search, and type/status filtering. Add new persisted fields to the Mongoose schema, route request handling when needed, initial form state, edit mapping, and rendered card fields together.

# Repository Conventions

- Backend modules use CommonJS (`require`/`module.exports`) and four-space indentation.
- Frontend modules use ES modules and JSX, with two-space indentation.
- API error handling is centralized in the client call sites: successful requests then refresh item data; mutation failures read `err.response?.data?.message` or use a UI-specific fallback.
- Route handlers return JSON `message` fields for validation/not-found errors and use status codes consistently: `201` for create, `404` for missing records, `400` for invalid input/IDs, and `500` for unexpected reads.
- `_id` is the MongoDB identifier used by React keys and update/delete API paths.
- Mongoose updates must keep `runValidators: true` for field changes to preserve schema validation.
- CSS is component/page-oriented through `App.css` and global/reset styles through `index.css`; no CSS-in-JS or component library is configured.
- Do not commit database credentials or add them to source-controlled files. The existing backend environment file must be treated as sensitive.
