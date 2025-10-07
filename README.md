# BLOCKTRACE — Module 1: User Interface & Complaint Submission

This lightweight React + Vite frontend implements Module 1 (UI & Complaint Submission) for BLOCKTRACE.

Features implemented
- Complaint submission form with validation (react-hook-form)
- Multiple file upload support (input field)
- Mocked API integration using Axios in `src/api.js` (submitComplaint, fetchComplaints)
- Complaint list (card view) with basic status badges
- Navbar and Footer components
- Routing via React Router (`/submit`, `/complaints`)
- Tailwind CSS for styling
- Loading spinner during submission

Assumptions
- This is a frontend-only scaffold. The `/api/complaints` endpoint is mocked in `src/api.js`.
- JWT authentication is a placeholder: a demo login button sets a dummy token in localStorage. Replace with real auth flows when backend is available.

Quick start (Windows PowerShell)
1. Open PowerShell in the project root (where this README is).
2. Install dependencies:

```powershell
npm install
```

3. Start the dev server:

```powershell
npm run dev
```

4. Open the URL shown by Vite (usually http://localhost:5173) in your browser.

Files added
- `src/pages/ComplaintForm.jsx` — form page with validation and file uploads
- `src/pages/ComplaintList.jsx` — list of previously submitted complaints (mocked)
- `src/components/Navbar.jsx` — top navigation with demo login/logout
- `src/components/Footer.jsx` — footer
- `src/App.jsx` — routes and minimal auth placeholder
- `src/api.js` — Axios helper and mocked submit/fetch functions
- `src/styles.css` — Tailwind entry

Requirements coverage
- React functional components & hooks: Done
- Form validation with React Hook Form: Done
- Success/error messages after submission: Done
- Tailwind CSS styling: Done (requires installing Tailwind via npm and using PostCSS during dev)
- Axios POST to `/api/complaints`: Provided as `submitComplaint` with mock; real call example commented: Done
- Multiple file uploads: Done (input type=file multiple)
- Navbar & Footer: Done
- Responsive layout: Implemented using Tailwind utility classes: Done
- Loading spinner: Done

Next steps / Integration notes
- Replace mocked API calls in `src/api.js` with real endpoints and set `client.baseURL`.
- Implement proper JWT login flow and user fetching.
- Add server-side validation and file size/type limits.
- Optional: add drag-and-drop file upload UI, progress bars, and unit tests.
