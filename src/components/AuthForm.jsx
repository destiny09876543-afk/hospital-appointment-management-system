import { useState } from "react";

function AuthForm({ onLogin, initialMode = "login" }) {
  const [mode, setMode] = useState(initialMode);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const isSignup = mode === "signup";

  function switchMode(newMode) {
    setMode(newMode);
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    const name = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (isSignup) {
      if (name === "" || cleanEmail === "" || password === "") {
        setError("Please fill in all fields.");
      } else if (password.length < 6) {
        setError("Password must be at least 6 characters.");
      } else if (password !== confirmPassword) {
        setError("Passwords do not match.");
      } else if (users.some((u) => u.email === cleanEmail)) {
        setError("An account with this email already exists.");
      } else {
        const user = { id: Date.now(), fullName: name, email: cleanEmail };
        users.push({ ...user, password });
        localStorage.setItem("users", JSON.stringify(users));
        onLogin(user);
      }
    } else {
      const found = users.find((u) => u.email === cleanEmail && u.password === password);
      if (found) {
        onLogin({ id: found.id, fullName: found.fullName, email: found.email });
      } else {
        setError("Wrong email or password.");
      }
    }
  }

  return (
    <div className="auth-card">
      <div className="tabs">
        <button type="button" className={isSignup ? "tab" : "tab active"} onClick={() => switchMode("login")}>
          Log in
        </button>
        <button type="button" className={isSignup ? "tab active" : "tab"} onClick={() => switchMode("signup")}>
          Sign up
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {isSignup && (
          <>
            <label htmlFor="fullName">Full name</label>
            <input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </>
        )}

        <label htmlFor="email">Email</label>
        <input id="email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        {isSignup && (
          <>
            <label htmlFor="confirmPassword">Confirm password</label>
            <input id="confirmPassword" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          </>
        )}

        <p className="error" role="alert">{error}</p>

        <button type="submit" className="primary-btn">
          {isSignup ? "Create account" : "Log in"}
        </button>
      </form>
    </div>
  );
}

export default AuthForm;
