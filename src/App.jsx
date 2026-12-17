import { useState, useEffect } from "react";
import AuthForm from "./components/AuthForm";
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import PatientForm from "./components/PatientForm";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";
import "./App.css";

function App() {
  // Pages: "home", "login", "signup", "patient", "book", "appointments"
  const [page, setPage] = useState("home");
  const [currentUser, setCurrentUser] = useState(
    () => JSON.parse(localStorage.getItem("currentUser")) || null
  );
  const [patients, setPatients] = useState(
    () => JSON.parse(localStorage.getItem("patients")) || []
  );
  const [appointments, setAppointments] = useState(
    () => JSON.parse(localStorage.getItem("appointments")) || []
  );

  // Save the records every time they change
  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  // Go to a page. Anyone not logged in is sent to the login form instead.
  function goTo(newPage) {
    if (!currentUser && newPage !== "home") {
      setPage("login");
    } else {
      setPage(newPage);
    }
  }

  function handleLogin(user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    setCurrentUser(user);
    setPage("home");
  }

  function handleLogout() {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    setPage("home");
  }

  return (
    <div className="app">
      <Navbar
        currentUser={currentUser}
        page={page}
        onChangePage={goTo}
        onOpenAuth={setPage}
        onLogout={handleLogout}
      />

      <main>
        {page === "home" && (
          <Landing
            currentUser={currentUser}
            patients={patients}
            appointments={appointments}
            onOpenAuth={setPage}
            onChangePage={goTo}
          />
        )}

        {page !== "home" && (
          <div className="page">
            {(page === "login" || page === "signup") && (
              <AuthForm key={page} initialMode={page} onLogin={handleLogin} />
            )}

            {page === "patient" && (
              <PatientForm
                patients={patients}
                onAddPatient={(patient) => setPatients([...patients, patient])}
              />
            )}

            {page === "book" && (
              <AppointmentForm
                patients={patients}
                appointments={appointments}
                onAddAppointment={(appt) => setAppointments([...appointments, appt])}
                onChangePage={goTo}
              />
            )}

            {page === "appointments" && (
              <AppointmentList
                appointments={appointments}
                onChangePage={goTo}
                onDelete={(id) => setAppointments(appointments.filter((a) => a.id !== id))}
                onUpdateStatus={(id, status) =>
                  setAppointments(
                    appointments.map((a) => (a.id === id ? { ...a, status } : a))
                  )
                }
              />
            )}
          </div>
        )}
      </main>

      <footer className="footer"></footer>
    </div>
  );
}

export default App;