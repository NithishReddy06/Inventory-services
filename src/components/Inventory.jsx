import { useState } from "react";
import StatCard from "./StatCard";
import ProductModal from "./ProductModal";
import { getProductImg, getFallback, CATEGORIES } from "../data";

function DeleteConfirm({ product, onConfirm, onCancel }) {
  return (
    <div className="del-overlay" onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}>
      <div className="del-box">
        <div className="del-emoji">⚠️</div>
        <h4>Delete Product?</h4>
        <p>Are you sure you want to delete "{product?.name}"? This cannot be undone.</p>
        <div className="del-btns">
          <button className="del-cancel" onClick={onCancel}>Cancel</button>
          <button className="del-confirm" onClick={onConfirm}>Yes, Delete</button>
        </div>
      </div>
    </div>
  );
}

function Inventory({ products, setProducts, setPage, showToast }) {
  const [search, setSearch]     = useState("");
  const [catFilter, setCatFilter] = useState("");
  const [statFilter, setStatFilter] = useState("");
  const [sortFilter, setSortFilter] = useState("");
  const [modalProduct, setModalProduct] = useState(undefined); // undefined = closed, null = add new, obj = edit
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [idCounter, setIdCounter] = useState(11);

  const totalVal = products.reduce((s, p) => s + p.price * p.stock, 0);
  const lowStock = products.filter((p) => p.stock > 0 && p.stock < (p.alert || 10)).length;
  const oos      = products.filter((p) => p.stock === 0).length;

  function getFiltered() {
    let list = products.slice();
    const q = search.toLowerCase();
    if (q) list = list.filter((p) => (p.name + (p.brand || "") + (p.sku || "")).toLowerCase().includes(q));
    if (catFilter) list = list.filter((p) => p.cat === catFilter);
    if (statFilter === "in")  list = list.filter((p) => p.stock >= (p.alert || 10));
    if (statFilter === "low") list = list.filter((p) => p.stock > 0 && p.stock < (p.alert || 10));
    if (statFilter === "out") list = list.filter((p) => p.stock === 0);
    if (sortFilter === "az") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sortFilter === "pl") list.sort((a, b) => a.price - b.price);
    if (sortFilter === "ph") list.sort((a, b) => b.price - a.price);
    if (sortFilter === "sl") list.sort((a, b) => a.stock - b.stock);
    if (sortFilter === "sh") list.sort((a, b) => b.stock - a.stock);
    return list;
  }

  function handleSave(form) {
    if (modalProduct && modalProduct.id) {
      // edit
      setProducts((prev) => prev.map((p) => p.id === modalProduct.id ? { ...p, ...form } : p));
      showToast("Product updated successfully");
    } else {
      // add
      setProducts((prev) => [...prev, { id: idCounter, ...form }]);
      setIdCounter((n) => n + 1);
      showToast("Product added successfully");
    }
    setModalProduct(undefined);
  }

  function handleDelete() {
    const p = deleteTarget;
    setProducts((prev) => prev.filter((x) => x.id !== p.id));
    setDeleteTarget(null);
    showToast(p.name + " deleted");
  }

  const filtered = getFiltered();

  return (
    <div className="content page-fade">
      <div className="page-heading">
        <div>
          <div className="breadcrumb">Home &gt; Inventory</div>
          <h2>Inventory Management</h2>
          <p>Manage all products and stock levels</p>
        </div>
        <button className="btn-back" onClick={() => setPage("home")}>← Back</button>
      </div>

      <div className="stats-grid">
        <StatCard icon="📦" iconClass="si-blue"   value={products.length}                          label="Total Products" />
        <StatCard icon="⚠️" iconClass="si-orange" value={lowStock}                                 label="Low Stock"      />
        <StatCard icon="❌" iconClass="si-red"    value={oos}                                      label="Out of Stock"   />
        <StatCard icon="💰" iconClass="si-green"  value={"₹" + (totalVal / 1000).toFixed(1) + "K"} label="Stock Value"   />
      </div>

      <div className="inv-toolbar">
        <input type="text" placeholder="Search name, brand or SKU..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={statFilter} onChange={(e) => setStatFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="in">In Stock</option>
          <option value="low">Low Stock</option>
          <option value="out">Out of Stock</option>
        </select>
        <select value={sortFilter} onChange={(e) => setSortFilter(e.target.value)}>
          <option value="">Sort</option>
          <option value="az">Name A-Z</option>
          <option value="pl">Price Low-High</option>
          <option value="ph">Price High-Low</option>
          <option value="sl">Stock Low-High</option>
          <option value="sh">Stock High-Low</option>
        </select>
        <button className="add-new-btn" onClick={() => setModalProduct(null)}>+ Add Product</button>
      </div>

      <div className="table-wrapper">
        <div className="table-top">
          <h3>Stock Register</h3>
          <span>{filtered.length} / {products.length} products</span>
        </div>
        <div className="tbl-scroll">
          <table>
            <thead>
              <tr>
                <th>Image</th><th>Product</th><th>Category</th>
                <th>Price</th><th>Stock</th><th>Value</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} style={{ textAlign: "center", color: "#aaa", padding: 24 }}>No products found.</td></tr>
              ) : filtered.map((p) => {
                const src = getProductImg(p.name, p.imgUrl);
                const fb  = getFallback(p.cat);
                const statusBadge = p.stock === 0
                  ? <span className="badge badge-red">Out of Stock</span>
                  : p.stock < (p.alert || 10)
                  ? <span className="badge badge-orange">Low Stock</span>
                  : <span className="badge badge-green">In Stock</span>;

                return (
                  <tr key={p.id}>
                    <td>
                      {src
                        ? <img className="inv-row-img" src={src} alt={p.name} onError={(e) => { e.target.style.display="none"; e.target.nextSibling.style.display="flex"; }} />
                        : null}
                      <div className="inv-row-img-fb" style={{ display: src ? "none" : "flex" }}>{fb}</div>
                    </td>
                    <td>
                      <div style={{ fontWeight: "bold", color: "#222" }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: "#bbb" }}>{p.brand}{p.sku ? " · " + p.sku : ""}</div>
                    </td>
                    <td><span className="badge badge-blue">{p.cat}</span></td>
                    <td style={{ fontWeight: "bold", color: "#003366" }}>₹{p.price.toLocaleString("en-IN")}</td>
                    <td><b>{p.stock}</b></td>
                    <td>₹{(p.price * p.stock).toLocaleString("en-IN")}</td>
                    <td>{statusBadge}</td>
                    <td>
                      <button className="btn-edit" onClick={() => setModalProduct(p)}>Edit</button>
                      <button className="btn-del"  onClick={() => setDeleteTarget(p)}>Delete</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modalProduct !== undefined && (
        <ProductModal
          product={modalProduct}
          onSave={handleSave}
          onClose={() => setModalProduct(undefined)}
        />
      )}

      {deleteTarget && (
        <DeleteConfirm
          product={deleteTarget}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}

export default Inventory;
