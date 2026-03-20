function Navbar({ page, setPage, onLogout, onInventoryClick }) {
  return (
    <div className="navbar">
      <div className="logo-section">
        <div className="logo-icon">📦</div>
        <div>
          <div className="company-title">Nithish Inventory Management Services Pvt. Ltd.</div>
          <div className="company-subtitle">Warehouse &amp; Supply Chain Management</div>
        </div>
      </div>
      <div className="nav-links">
        <button className={page === "home" ? "active" : ""} onClick={() => setPage("home")}>Home</button>
        <button className={page === "customer" ? "active" : ""} onClick={() => setPage("customer")}>Customer</button>
        <button className={page === "inventory" ? "active" : ""} onClick={onInventoryClick}>Inventory</button>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Navbar;
