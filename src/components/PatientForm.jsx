import { useState } from "react";

const phoneChars = /^[+\d\s()-]+$/; // only digits, +, spaces, brackets and dashes
const emailShape = /^\S+@\S+\.\S+$/; // something@something.something

function PatientForm({ patients, onAddPatient }) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const name = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim().toLowerCase();
    const digitCount = cleanPhone.replace(/\D/g, "").length;

    if (name === "" || cleanPhone === "" || cleanEmail === "") {
      setError("Please fill in all fields.");
    } else if (!phoneChars.test(cleanPhone) || digitCount < 7 || digitCount > 15) {
      setError("Enter a valid phone number (7 to 15 digits).");
    } else if (!emailShape.test(cleanEmail)) {
      setError("Enter a valid email address.");
    } else if (patients.some((p) => p.phone === cleanPhone)) {
      setError("A patient with this phone number is already registered.");
    } else {
      onAddPatient({ id: Date.now(), fullName: name, phone: cleanPhone, email: cleanEmail });
      setSuccess(name + " has been registered.");
      setFullName("");
      setPhone("");
      setEmail("");
    }
  }

  return (
    <>
      <div className="form-card">
<h2 style={{ color: "black" }}>Register Patient</h2>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="patientName">Full name</label>
          <input id="patientName" value={fullName} onChange={(e) => setFullName(e.target.value)} />

          <label htmlFor="patientPhone">Phone number</label>
          <input id="patientPhone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />

          <label htmlFor="patientEmail">Email address</label>
          <input id="patientEmail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

          <p className="error" role="alert">{error}</p>
          <p className="success" role="status">{success}</p>

          <button type="submit" className="primary-btn">Register patient</button>
        </form>
      </div>

      <div className="form-card">
        <h2 style={{ color: "black"}}>Registered patients ({patients.length})</h2>

        {patients.length === 0 ? (
          <p className="empty-text">No patients registered yet.</p>
        ) : (
          <ul className="patient-list">
            {patients.map((p) => (
              <li key={p.id}>
                <strong>{p.fullName}</strong>
                <span>{p.phone}</span>
                <span>{p.email}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default PatientForm;
