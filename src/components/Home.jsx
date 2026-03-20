import StatCard from "./StatCard";

function Home({ products, orders, setPage }) {
  const totalVal = products.reduce((s, p) => s + p.price * p.stock, 0);
  const outOfStock = products.filter((p) => p.stock === 0).length;

  return (
    <div className="content page-fade">
      <div className="hero-section">
        <div>
          <h1>Welcome to Nithish IMS</h1>
          <p>
            A complete warehouse management system to manage inventory, customer
            orders and product tracking all in one place.
          </p>
          <div className="hero-tags">
            <span className="hero-tag">📍 Vellore, Tamil Nadu</span>
            <span className="hero-tag">📋 ISO 9001:2015</span>
            <span className="hero-tag">🔒 GST Compliant</span>
          </div>
        </div>
        <div className="hero-bigicon">🏭</div>
      </div>

      <div className="stats-grid">
        <StatCard icon="📦" iconClass="si-blue"   value={products.length}                          label="Total Products"  />
        <StatCard icon="🛒" iconClass="si-green"  value={orders.length}                            label="Total Orders"    />
        <StatCard icon="⚠️" iconClass="si-orange" value={outOfStock}                               label="Out of Stock"    />
        <StatCard icon="💰" iconClass="si-red"    value={"₹" + (totalVal / 1000).toFixed(1) + "K"} label="Inventory Value" />
      </div>

      <div className="module-cards">
        <div className="module-card" onClick={() => setPage("customer")}>
          <div className="mc-top">
            <div className="mc-icon">🛒</div>
            <div>
              <div className="mc-title">Customer Portal</div>
              <div className="mc-desc">View products and place orders</div>
            </div>
          </div>
          <ul className="mc-list">
            <li>Browse all products with images</li>
            <li>Filter and search products</li>
            <li>Add to cart and checkout</li>
            <li>Track your order in real time</li>
            <li>View full order history</li>
          </ul>
          <button className="mc-btn" onClick={(e) => { e.stopPropagation(); setPage("customer"); }}>
            Open Customer Portal
          </button>
        </div>

        <div className="module-card" onClick={() => setPage("inventory")}>
          <div className="mc-top">
            <div className="mc-icon green-icon">📦</div>
            <div>
              <div className="mc-title">Inventory Management</div>
              <div className="mc-desc">Manage products and stock</div>
            </div>
          </div>
          <ul className="mc-list">
            <li>Add and remove products</li>
            <li>Edit prices and stock quantity</li>
            <li>Filter by category and status</li>
            <li>View stock value reports</li>
            <li>Low stock alerts</li>
          </ul>
          <button className="mc-btn" onClick={(e) => { e.stopPropagation(); setPage("inventory"); }}>
            Open Inventory
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
