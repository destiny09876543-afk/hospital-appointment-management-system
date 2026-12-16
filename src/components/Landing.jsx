import heroImage from "../assets/hero.jpg";

function Landing({ patients, appointments, onChangePage }) {
  const statuses = ["Pending", "Confirmed", "Completed"];

  return (
    <>
      <section className="hero">
        <div>
<h1 style={{ color: "#0f6e6e" }}>Less Waiting, More Healing</h1>


          <div className="hero-buttons">
            <button className="btn-fill big" onClick={() => onChangePage("book")}>
              Book an appointment
            </button>
            <button className="btn-outline big" onClick={() => onChangePage("appointments")}>
              View appointments
            </button>
          </div>
        </div>

        <img className="hero-img" src={heroImage} alt="A smiling nurse examining a patient" />
      </section>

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
    </>
  );
}

export default Landing;