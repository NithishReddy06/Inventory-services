import { useState, useEffect } from "react";
import { CATEGORIES } from "../data";

const emptyForm = {
  name: "", cat: "Electronics", brand: "", price: "",
  stock: "", alert: "10", sku: "", imgUrl: "", desc: ""
};

function ProductModal({ product, onSave, onClose }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name, cat: product.cat, brand: product.brand || "",
        price: product.price, stock: product.stock, alert: product.alert || 10,
        sku: product.sku || "", imgUrl: product.imgUrl || "", desc: product.desc || ""
      });
    } else {
      setForm(emptyForm);
    }
  }, [product]);

  function set(field, val) {
    setForm((prev) => ({ ...prev, [field]: val }));
  }

  function handleSave() {
    if (!form.name.trim()) { alert("Please enter a product name"); return; }
    onSave({
      ...form,
      price: parseFloat(form.price) || 0,
      stock: parseInt(form.stock) || 0,
      alert: parseInt(form.alert) || 10,
    });
  }

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-content">
        <h3>{product ? "Edit Product" : "Add New Product"}</h3>
        <div className="modal-note">Please fill in all required fields marked with *</div>
        <div className="form-2col">
          <div className="f-group full-width">
            <label>Product Name *</label>
            <input placeholder="e.g. Wireless Mouse" value={form.name} onChange={(e) => set("name", e.target.value)} />
          </div>
          <div className="f-group">
            <label>Category *</label>
            <select value={form.cat} onChange={(e) => set("cat", e.target.value)}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="f-group">
            <label>Brand</label>
            <input placeholder="e.g. Samsung" value={form.brand} onChange={(e) => set("brand", e.target.value)} />
          </div>
          <div className="f-group">
            <label>Price (₹) *</label>
            <input type="number" min="0" placeholder="0" value={form.price} onChange={(e) => set("price", e.target.value)} />
          </div>
          <div className="f-group">
            <label>Stock Qty *</label>
            <input type="number" min="0" placeholder="0" value={form.stock} onChange={(e) => set("stock", e.target.value)} />
          </div>
          <div className="f-group">
            <label>Low Stock Alert</label>
            <input type="number" min="1" placeholder="10" value={form.alert} onChange={(e) => set("alert", e.target.value)} />
          </div>
          <div className="f-group">
            <label>SKU Code</label>
            <input placeholder="e.g. ELEC-001" value={form.sku} onChange={(e) => set("sku", e.target.value)} />
          </div>
          <div className="f-group">
            <label>Image URL</label>
            <input placeholder="https://..." value={form.imgUrl} onChange={(e) => set("imgUrl", e.target.value)} />
          </div>
          <div className="f-group full-width">
            <label>Description</label>
            <textarea placeholder="Short description..." value={form.desc} onChange={(e) => set("desc", e.target.value)} />
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn-cancel-modal" onClick={onClose}>Cancel</button>
          <button className="btn-save-modal" onClick={handleSave}>Save Product</button>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
