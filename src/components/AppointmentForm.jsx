import { useState } from "react";

function AppointmentForm({ patients, appointments, onAddAppointment, onChangePage }) {
  const [patientId, setPatientId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Today's date as YYYY-MM-DD (used to block past dates)
  const today = new Date().toLocaleDateString("en-CA");

  // No patients yet, so nothing to book for
  if (patients.length === 0) {
    return (
      <div className="form-card">
        <h2>Book Appointment</h2>
        <p className="empty-text">Register a patient first, then you can book an appointment.</p>
        <button type="button" className="btn-fill" onClick={() => onChangePage("patient")}>
          Register a patient
        </button>
      </div>
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const patient = patients.find((p) => p.id === Number(patientId));

    if (!patient || date === "" || time === "" || reason.trim() === "") {
      setError("Please fill in all fields.");
    } else if (date < today) {
      setError("The appointment date cannot be in the past.");
    } else if (appointments.some((a) => a.date === date && a.time === time)) {
      setError("That date and time is already booked. Choose another time.");
    } else {
      onAddAppointment({
        id: Date.now(),
        patientId: patient.id,
        patientName: patient.fullName,
        date,
        time,
        reason: reason.trim(),
        status: "Pending",
      });
      setSuccess("Appointment booked for " + patient.fullName + ".");
      setPatientId("");
      setDate("");
      setTime("");
      setReason("");
    }
  }

  return (
    <div className="form-card">
<h2 style={{ color: "black" }}>Book Appointment</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label id="black"  htmlFor="apptPatient">Patient</label>
        <select id="apptPatient" value={patientId} onChange={(e) => setPatientId(e.target.value)}>
          <option id="black"  value="">Select a patient</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>{p.fullName}</option>
          ))}
        </select>

        <label htmlFor="apptDate">Appointment date</label>
        <input id="apptDate" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />

        <label htmlFor="apptTime">Appointment time</label>
        <input id="apptTime" type="time" value={time} onChange={(e) => setTime(e.target.value)} />

        <label htmlFor="apptReason">Reason for visit</label>
        <textarea id="apptReason" rows="3" value={reason} onChange={(e) => setReason(e.target.value)} />

        <p className="error" role="alert">{error}</p>
        <p className="success" role="status">{success}</p>

        <button type="submit" className="primary-btn">Book appointment</button>
      </form>
    </div>
  );
}

export default AppointmentForm;
