function Navbar({ currentUser, page, onChangePage, onOpenAuth, onLogout }) {
  const links = [{ id: "home", label: "Home" }];


  if (currentUser) {
    links.push({ id: "patient", label: "Register Patient" });
    links.push({ id: "book", label: "Book Appointment" });
    links.push({ id: "appointments", label: "Appointments" });
  }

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

      <div className="nav-actions">
        {currentUser ? (
          <>
            <span className="hello">Hello, {currentUser.fullName}</span>
            <button type="button" className="btn-outline" onClick={onLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <button type="button" className="btn-outline" onClick={() => onOpenAuth("login")}>
              Log in
            </button>
            <button type="button" className="btn-fill" onClick={() => onOpenAuth("signup")}>
              Sign up
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
