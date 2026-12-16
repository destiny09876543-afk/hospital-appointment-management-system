import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import PatientForm from "./components/PatientForm";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";
import "./App.css";

function App() {
  // Pages: "home", "patient", "book", "appointments"
  const [page, setPage] = useState("home");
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

  return (
    <div className="app">
      <Navbar page={page} onChangePage={setPage} />

      <main>
        {page === "home" && (
          <Landing patients={patients} appointments={appointments} onChangePage={setPage} />
        )}

        {page !== "home" && (
          <div className="page">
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
                onChangePage={setPage}
              />
            )}

            {page === "appointments" && (
              <AppointmentList
                appointments={appointments}
                onChangePage={setPage}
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