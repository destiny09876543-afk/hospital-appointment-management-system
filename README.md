# Hospital Appointment Management System

A React web application that helps a small clinic keep a simple record of patients and manage their appointment bookings.

## Student Details

- Full name: Odeh Destiny Ukwenya
- Batch: CPISM11
- **Project title:** Hospital Appointment Management System

## Features

- Home page with a clinic overview: total appointments, a count for each status (Pending, Confirmed, Completed), and the number of registered patients.
- Register Patient form with full name, phone number and email address. It checks for empty fields, a valid phone number, a valid email and duplicate phone numbers.
- Book Appointment form with a patient dropdown (from registered patients), date, time and reason for visit. Past dates and double bookings (same date and time) are blocked. New appointments start as *Pending*.
- Appointmentlist showing every booking, earliest first, with a clear message when there are no records.
- Search appointments by patient name.
- Update status of an appointment to Pending, Confirmed or Completed.
- Delete an appointment (with a confirmation message).
- localStorage keeps patients and appointments after a page refresh.

## Technologies Used

- React (with Vite)
- JavaScript (ES6+)
- CSS
- Browser `localStorage`

## How to Run the Application

You need [Node.js](https://nodejs.org/) installed.

1. Open a terminal in the project folder.
2. Install the dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm run dev
   ```
4. Open the address shown in the terminal (usually `http://localhost:5173`).

## Project Structure

```
src/
  assets/
    hero.jpg
  components/
    Navbar.jsx           Navigation bar
    Landing.jsx          Home page and clinic overview
    PatientForm.jsx      Register a patient
    AppointmentForm.jsx  Book an appointment
    AppointmentList.jsx  List, search, status update and delete
  App.jsx                Holds the data (state) and shows the right page
  App.css                Styles
  main.jsx               Entry point
```

## How It Works

- `App.jsx` holds two lists in React state, `patients` and `appointments`, and passes them to the other components as props.
- The components never change the lists directly. They call functions passed down from `App.jsx` (add, update status, delete).
- A `useEffect` saves both lists to `localStorage` every time they change, and they are loaded again when the app starts.
- The navigation bar changes a `page` state value, and `App.jsx` shows the matching component.

## Notes

- Data is saved in the browser's `localStorage`, so it stays on one browser on one computer. Opening the app in a different browser, or clearing the browser data, starts with empty records.
- Login and signup were not part of the project requirements, so the app opens directly without authentication.
- Hero image: photo by Ben Iwara on Unsplash.

## Screenshots

### Patient registration
![Patient registration](screenshots/patient-registration.png)

### Appointment list
![Appointment list](screenshots/appointment-list.png)

### Search
![Search](screenshots/search.png)

### Status update
![Status update](screenshots/status.png)

## Deployed Link
https://hospital-appointment-management-sys-mu.vercel.app

