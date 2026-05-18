function Navbar({ setPage, setRole, role }) {

  const handleLogout = () => {
    localStorage.clear();
    setRole(null);
    alert("Logged out successfully");
    setPage("home");
  };

  return (
    <div className="navbar">
      <h2 onClick={() => setPage("home")}>CampusHub</h2>

      <div>
        <span style={{ marginRight: "10px" }}>
          {role ? `Logged in: ${role}` : "Not logged in"}
        </span>

        <button onClick={() => setPage("login")}>Sign In</button>
        <button onClick={() => setPage("signup")}>Sign Up</button>

        {role && (
          <button onClick={handleLogout}>Logout</button>
        )}
      </div>
    </div>
  );
}

export default Navbar;