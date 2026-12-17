import heroImage from "../assets/hero.jpg";

function Landing({ currentUser, patients, appointments, onOpenAuth, onChangePage }) {
  const statuses = ["Pending", "Confirmed", "Completed"];

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Hospital Appointment Management System</p>
          <h1 style={{ color: "#0f6e6e" }}>Your Health, Our Priority</h1>
          <p className="hero-sub">
            A simple way for clinic staff to register patients, book appointments
            and keep every record organised.
          </p>

          <div className="hero-buttons">
            {currentUser ? (
              <>
                <button className="btn-fill big" onClick={() => onChangePage("book")}>
                  Book an appointment
                </button>
                <button className="btn-outline big" onClick={() => onChangePage("appointments")}>
                  View appointments
                </button>
              </>
            ) : (
              <>
                <button className="btn-fill big" onClick={() => onOpenAuth("signup")}>
                  Create an account
                </button>
                <button className="btn-outline big" onClick={() => onOpenAuth("login")}>
                  Log in
                </button>
              </>
            )}
          </div>
        </div>

        <img className="hero-img" src={heroImage} alt="A smiling nurse examining a patient" />
      </section>

      {currentUser && (
        <section className="overview">
          <h2>Clinic overview</h2>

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
        </section>
      )}
    </>
  );
}

export default Landing;
