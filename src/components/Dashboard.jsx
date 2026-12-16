function Dashboard({ patients, appointments }) {
  const statuses = ["Pending", "Confirmed", "Completed"];

  return (
    <div className="list-wrap">
      <h2>Dashboard</h2>

      <div className="stats">
        <div className="stat-card total">
          <p className="stat-number">{appointments.length}</p>
          <p>Total appointments</p>
        </div>

        {statuses.map((status) => (
          <div className={"stat-card " + status.toLowerCase()} key={status}>
            <p className="stat-number">
              {appointments.filter((a) => a.status === status).length}
            </p>
            <p>{status}</p>
          </div>
        ))}
      </div>

      <p className="patient-total">Registered patients: {patients.length}</p>
    </div>
  );
}

export default Dashboard;
