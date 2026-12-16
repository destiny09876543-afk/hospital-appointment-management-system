import { useState } from "react";

function AppointmentList({ appointments, onChangePage, onDelete, onUpdateStatus }) {
  const [search, setSearch] = useState("");

  // Earliest first, then keep only the names that contain the search text
  const visible = [...appointments]
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    .filter((a) => a.patientName.toLowerCase().includes(search.trim().toLowerCase()));

  function handleDelete(a) {
    if (window.confirm("Delete the appointment for " + a.patientName + "?")) {
      onDelete(a.id);
    }
  }

  // Nothing booked yet
  if (appointments.length === 0) {
    return (
      <div className="list-wrap">
        <h2>Appointments (0)</h2>
        <div className="form-card">
          <p className="empty-text">No appointments to show.</p>
          <button type="button" className="btn-fill" onClick={() => onChangePage("book")}>
            Book an appointment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="list-wrap">
      <h2>Appointments ({appointments.length})</h2>

      <div className="search-bar">
        <label htmlFor="search">Search by patient name</label>
        <input id="search" type="search" placeholder="Type a name..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {visible.length === 0 && <p className="empty-text">No appointments match your search.</p>}

            <ul className="appt-list">
        {visible.map((a) => (
          <li className="appt-row" key={a.id}>
            <strong>{a.patientName}</strong>
            <p>{a.date} at {a.time} - {a.reason}</p>

            <label htmlFor={"status-" + a.id}>Status:</label>
            <select id={"status-" + a.id} value={a.status} onChange={(e) => onUpdateStatus(a.id, e.target.value)}>
              <option>Pending</option>
              <option>Confirmed</option>
              <option>Completed</option>
            </select>

            <button type="button" className="delete-btn" onClick={() => handleDelete(a)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AppointmentList;