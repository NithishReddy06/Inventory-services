import { useState } from "react";
import StatCard from "./StatCard";
import { getProductImg, getFallback, CATEGORIES } from "../data";

function ProductCard({ p, cart, wishlist, onAddCart, onToggleWish }) {
  const src = getProductImg(p.name, p.imgUrl);
  const fb = getFallback(p.cat);
  const inCart = !!cart[p.id];
  const wished = wishlist.has(p.id);

  const stockEl = p.stock === 0
    ? <div className="stock-none">Out of Stock</div>
    : p.stock < (p.alert || 10)
    ? <div className="stock-warn">Only {p.stock} left!</div>
    : <div className="stock-good">In Stock ({p.stock})</div>;

  return (
    <div className="product-card">
      {src
        ? <img className="pimg" src={src} alt={p.name} onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
        : null}
      <div className="pimg-placeholder" style={{ display: src ? "none" : "flex" }}>{fb}</div>
      <div className="prod-info">
        <div className="prod-category">{p.cat}</div>
        <div className="prod-name">{p.name}</div>
        <div className="prod-brand-sku">{p.brand}{p.sku ? " · " + p.sku : ""}</div>
        <div className="wish-price-row">
          <div className="prod-price">₹{p.price.toLocaleString("en-IN")}</div>
          <button className="wishlist-btn" onClick={() => onToggleWish(p.id)}>
            {wished ? "❤️" : "🤍"}
          </button>
        </div>
        {stockEl}
        <button
          className={`cart-btn${inCart ? " already-in" : ""}`}
          onClick={() => onAddCart(p.id)}
          disabled={p.stock === 0}
        >
          {inCart ? `✔ Added (${cart[p.id]})` : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

function CartPanel({ products, cart, onChangeQty, onPlaceOrder }) {
  const ids = Object.keys(cart).filter((k) => cart[k] > 0);
  const subtotal = ids.reduce((s, id) => {
    const p = products.find((x) => x.id == id);
    return s + p.price * cart[id];
  }, 0);
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

  return (
    <div className="cart-box">
      <div className="cart-heading">
        Shopping Cart
        <span className="cart-count-badge">{ids.length}</span>
      </div>
      {ids.length === 0 ? (
        <div className="empty-cart-msg">Cart is empty</div>
      ) : (
        ids.map((id) => {
          const p = products.find((x) => x.id == id);
          const src = getProductImg(p.name, p.imgUrl);
          const fb = getFallback(p.cat);
          return (
            <div className="cart-row-item" key={id}>
              {src
                ? <img className="cart-thumb" src={src} alt={p.name} onError={(e) => { e.target.style.display="none"; e.target.nextSibling.style.display="flex"; }} />
                : null}
              <div className="cart-thumb-fb" style={{ display: src ? "none" : "flex" }}>{fb}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="cart-item-name">{p.name}</div>
                <div className="cart-item-each">₹{p.price.toLocaleString("en-IN")} each</div>
              </div>
              <div className="qty-wrap">
                <button className="q-btn" onClick={() => onChangeQty(parseInt(id), -1)}>-</button>
                <span className="q-count">{cart[id]}</span>
                <button className="q-btn" onClick={() => onChangeQty(parseInt(id), 1)}>+</button>
              </div>
              <div className="cart-item-total">₹{(p.price * cart[id]).toLocaleString("en-IN")}</div>
            </div>
          );
        })
      )}
      {ids.length > 0 && (
        <div className="bill-section">
          <div className="bill-row"><span>Subtotal</span><span>₹{subtotal.toLocaleString("en-IN")}</span></div>
          <div className="bill-row"><span>GST (18%)</span><span>₹{gst.toLocaleString("en-IN")}</span></div>
          <div className="bill-row"><span>Delivery</span><span style={{ color: "#28a745" }}>FREE</span></div>
          <div className="bill-row grand"><span>Total</span><span>₹{total.toLocaleString("en-IN")}</span></div>
        </div>
      )}
      <button className="order-btn" onClick={onPlaceOrder} disabled={ids.length === 0}>
        Place Order
      </button>
    </div>
  );
}

function TrackTab({ orders }) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);

  function doTrack() {
    const o = orders.find((x) => x.id === query.trim().toUpperCase());
    if (o) { setResult(o); setNotFound(false); }
    else   { setResult(null); setNotFound(true); }
  }

  const icons = { Pending: "⏳", Processing: "⚙️", Shipped: "🚚", Delivered: "✅" };

  const steps = result ? [
    { label: "Order Placed",   desc: "Order confirmed and payment received",  done: true,                                              cur: false },
    { label: "Processing",     desc: "Warehouse is packing your items",        done: ["Shipped","Delivered"].includes(result.status),  cur: result.status === "Processing" },
    { label: "Shipped",        desc: "Your order is on the way",               done: result.status === "Delivered",                    cur: result.status === "Shipped" },
    { label: "Delivered",      desc: "Package has been delivered to you",      done: false,                                            cur: result.status === "Delivered" },
  ] : [];

  return (
    <div className="track-area">
      <div className="track-bar">
        <input
          type="text"
          placeholder="Enter your Order ID, e.g. ORD-001"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && doTrack()}
        />
        <button className="track-go-btn" onClick={doTrack}>Track</button>
      </div>

      {notFound && (
        <div className="track-result-area">
          <p style={{ color: "red", fontSize: 13 }}>
            Order not found. Try: {orders.map((o) => o.id).join(", ") || "No orders yet"}
          </p>
        </div>
      )}

      {result && (
        <div className="track-result-area">
          <div className="track-header">
            <div className="track-emoji">{icons[result.status] || "📦"}</div>
            <div>
              <div className="track-order-id">
                {result.id} &nbsp;
                <span className={`badge badge-blue`}>{result.status}</span>
              </div>
              <div className="track-items-txt">{result.items}</div>
              <div className="track-total-txt">₹{result.total.toLocaleString("en-IN")} (incl. GST) · {result.date}</div>
            </div>
          </div>
          <div className="steps-list">
            {steps.map((s, i) => (
              <div key={i} className={`step-item${s.done ? " done-step" : ""}${s.cur ? " cur-step" : ""}`}>
                <div className="step-dot">{s.done ? "✓" : ""}</div>
                <div>
                  <div className="step-name">{s.label}</div>
                  <div className="step-info">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function OrdersTab({ orders, onUpdateStatus }) {
  const [filter, setFilter] = useState("");
  const list = filter ? orders.filter((o) => o.status === filter) : orders;
  const clsMap = { Pending: "badge-orange", Processing: "badge-blue", Shipped: "badge-blue", Delivered: "badge-green" };

  return (
    <div>
      <div className="filter-row" style={{ marginBottom: 14 }}>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All Orders</option>
          {["Pending","Processing","Shipped","Delivered"].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="table-wrapper">
        <div className="table-top">
          <h3>Order History</h3>
          <span>{list.length} order(s)</span>
        </div>
        <div className="tbl-scroll">
          <table>
            <thead>
              <tr>
                <th>Order ID</th><th>Items</th><th>Subtotal</th>
                <th>GST</th><th>Total</th><th>Date</th><th>Status</th><th>Change Status</th>
              </tr>
            </thead>
            <tbody>
              {list.length === 0 ? (
                <tr><td colSpan={8} style={{ textAlign: "center", color: "#aaa", padding: 24 }}>No orders yet.</td></tr>
              ) : list.map((o) => (
                <tr key={o.id}>
                  <td style={{ fontWeight: "bold", color: "#003366" }}>{o.id}</td>
                  <td style={{ maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 12 }}>{o.items}</td>
                  <td>₹{o.sub.toLocaleString("en-IN")}</td>
                  <td>₹{o.gst.toLocaleString("en-IN")}</td>
                  <td style={{ fontWeight: "bold" }}>₹{o.total.toLocaleString("en-IN")}</td>
                  <td style={{ color: "#aaa", fontSize: 12 }}>{o.date}</td>
                  <td><span className={`badge ${clsMap[o.status] || "badge-gray"}`}>{o.status}</span></td>
                  <td>
                    <select
                      style={{ padding: "5px 8px", border: "1px solid #ccc", borderRadius: 4, fontSize: 12, fontFamily: "Arial", cursor: "pointer" }}
                      value={o.status}
                      onChange={(e) => onUpdateStatus(o.id, e.target.value)}
                    >
                      {["Pending","Processing","Shipped","Delivered"].map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Customer({ products, setProducts, orders, setOrders, setPage, showToast }) {
  const [tab, setTab] = useState("products");
  const [cart, setCart] = useState({});
  const [wishlist, setWishlist] = useState(new Set());
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("");
  const [sortFilter, setSortFilter] = useState("");

  const available = products.filter((p) => p.stock > 0).length;
  const cats = new Set(products.map((p) => p.cat)).size;

  function getFiltered() {
    let list = products.slice();
    if (search) list = list.filter((p) => (p.name + " " + p.brand + " " + p.desc).toLowerCase().includes(search.toLowerCase()));
    if (catFilter) list = list.filter((p) => p.cat === catFilter);
    if (sortFilter === "pl")  list.sort((a, b) => a.price - b.price);
    if (sortFilter === "ph")  list.sort((a, b) => b.price - a.price);
    if (sortFilter === "az")  list.sort((a, b) => a.name.localeCompare(b.name));
    if (sortFilter === "stk") list.sort((a, b) => b.stock - a.stock);
    return list;
  }

  function addCart(id) {
    const p = products.find((x) => x.id === id);
    if (!p || p.stock === 0) return;
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    showToast(p.name + " added to cart");
  }

  function changeQty(id, delta) {
    setCart((prev) => {
      const newQty = (prev[id] || 0) + delta;
      if (newQty <= 0) { const c = { ...prev }; delete c[id]; return c; }
      return { ...prev, [id]: newQty };
    });
  }

  function toggleWish(id) {
    setWishlist((prev) => {
      const s = new Set(prev);
      if (s.has(id)) s.delete(id); else s.add(id);
      return s;
    });
    const p = products.find((x) => x.id === id);
    showToast(wishlist.has(id) ? "Removed from wishlist" : "Added to wishlist");
  }

  function placeOrder() {
    const ids = Object.keys(cart).filter((k) => cart[k] > 0);
    if (!ids.length) return;
    let sub = 0;
    const itemNames = [];
    const updatedProducts = products.map((p) => {
      if (cart[p.id]) {
        sub += p.price * cart[p.id];
        itemNames.push(`${p.name} x${cart[p.id]}`);
        return { ...p, stock: p.stock - cart[p.id] };
      }
      return p;
    });
    const gst = Math.round(sub * 0.18);
    const oid = "ORD-" + String(orders.length + 1).padStart(3, "0");
    setProducts(updatedProducts);
    setOrders((prev) => [{ id: oid, items: itemNames.join(", "), sub, gst, total: sub + gst, date: new Date().toLocaleDateString("en-IN"), status: "Pending" }, ...prev]);
    setCart({});
    showToast("Order " + oid + " placed successfully!");
  }

  function updateOrderStatus(id, status) {
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status } : o));
    showToast("Order " + id + " updated to " + status);
  }

  const wishedProducts = products.filter((p) => wishlist.has(p.id));

  return (
    <div className="content page-fade">
      <div className="page-heading">
        <div>
          <div className="breadcrumb">Home &gt; Customer</div>
          <h2>Customer Portal</h2>
          <p>Browse products and manage your orders</p>
        </div>
        <button className="btn-back" onClick={() => setPage("home")}>← Back</button>
      </div>

      <div className="tab-nav">
        {[["products","🛍 Products"],["wishlist","❤️ Wishlist"],["track","📍 Track Order"],["orders","📋 My Orders"]].map(([t, label]) => (
          <button key={t} className={tab === t ? "active-tab" : ""} onClick={() => setTab(t)}>{label}</button>
        ))}
      </div>

      {/* PRODUCTS */}
      {tab === "products" && (
        <div className="tab-fade">
          <div className="stats-grid">
            <StatCard icon="🛍️" iconClass="si-blue"   value={products.length} label="Total Products" />
            <StatCard icon="✅"  iconClass="si-green"  value={available}       label="Available"      />
            <StatCard icon="🏷️" iconClass="si-orange" value={cats}            label="Categories"     />
            <StatCard icon="📋" iconClass="si-red"    value={orders.length}   label="Your Orders"   />
          </div>
          <div className="filter-row">
            <input type="text" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
              <option value="">All Categories</option>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <select value={sortFilter} onChange={(e) => setSortFilter(e.target.value)}>
              <option value="">Sort By</option>
              <option value="pl">Price Low to High</option>
              <option value="ph">Price High to Low</option>
              <option value="az">Name A-Z</option>
              <option value="stk">Stock High First</option>
            </select>
          </div>
          <div className="shop-layout">
            <div>
              <div className="products-grid">
                {getFiltered().length === 0
                  ? <div style={{ gridColumn: "1/-1", textAlign: "center", padding: 40, color: "#aaa" }}>No products found.</div>
                  : getFiltered().map((p) => (
                    <ProductCard key={p.id} p={p} cart={cart} wishlist={wishlist} onAddCart={addCart} onToggleWish={toggleWish} />
                  ))
                }
              </div>
            </div>
            <CartPanel products={products} cart={cart} onChangeQty={changeQty} onPlaceOrder={placeOrder} />
          </div>
        </div>
      )}

      {/* WISHLIST */}
      {tab === "wishlist" && (
        <div className="tab-fade">
          <div className="stats-grid">
            <StatCard icon="❤️" iconClass="si-red" value={wishedProducts.length} label="Saved Items" />
          </div>
          {wishedProducts.length === 0
            ? <div style={{ textAlign: "center", padding: 40, color: "#aaa" }}>No items saved. Tap ❤️ on any product.</div>
            : <div className="products-grid">
                {wishedProducts.map((p) => (
                  <ProductCard key={p.id} p={p} cart={cart} wishlist={wishlist} onAddCart={addCart} onToggleWish={toggleWish} />
                ))}
              </div>
          }
        </div>
      )}

      {/* TRACK */}
      {tab === "track" && <div className="tab-fade"><TrackTab orders={orders} /></div>}

      {/* ORDERS */}
      {tab === "orders" && <div className="tab-fade"><OrdersTab orders={orders} onUpdateStatus={updateOrderStatus} /></div>}
    </div>
  );
}

export default Customer;
