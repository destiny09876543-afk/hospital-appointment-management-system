const links = [
  { id: "home", label: "Home" },
  { id: "patient", label: "Register Patient" },
  { id: "book", label: "Book Appointment" },
  { id: "appointments", label: "Appointments" },
];

function Navbar({ page, onChangePage }) {
  return (
    <nav className="navbar" aria-label="Main">
      <button type="button" className="brand" onClick={() => onChangePage("home")}>
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" fill="#0f6e6e" />
        </svg>
        AlwaysCare Clinic
      </button>

      <div className="nav-links">
        {links.map((link) => (
          <button
            key={link.id}
            type="button"
            className={page === link.id ? "nav-btn active" : "nav-btn"}
            aria-current={page === link.id ? "page" : undefined}
            onClick={() => onChangePage(link.id)}
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
