import { useState } from "react";

const WORKER_ID   = "W001";
const WORKER_PASS = "worker@123";

function WorkerAuth({ onSuccess, onClose }) {
  const [wid,   setWid]   = useState("");
  const [wpass, setWpass] = useState("");
  const [error, setError] = useState(false);

  function handleCheck() {
    if (wid.trim() === WORKER_ID && wpass === WORKER_PASS) {
      setError(false);
      onSuccess();
    } else {
      setError(true);
      setWpass("");
    }
  }

  function handleKey(e) {
    if (e.key === "Enter") handleCheck();
  }

  return (
    <div
      className="modal-overlay open"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-content" style={{ maxWidth: 380 }}>
        <div style={{ textAlign: "center", fontSize: 36, marginBottom: 10 }}>🔐</div>
        <h3 style={{ textAlign: "center", marginBottom: 4 }}>Inventory Access</h3>
        <div className="modal-note" style={{ textAlign: "center", marginBottom: 18 }}>
          This area is restricted to authorized warehouse workers only.
        </div>

        {error && (
          <div style={{ color: "#cc0000", fontSize: 12.5, background: "#fff0f0", border: "1px solid #ffcccc", borderRadius: 5, padding: "7px 10px", marginBottom: 12 }}>
            Invalid Worker ID or Password. Access denied.
          </div>
        )}

        <div className="f-group" style={{ marginBottom: 14 }}>
          <label>Worker ID</label>
          <input
            type="text"
            placeholder="Enter Worker ID"
            value={wid}
            onChange={(e) => setWid(e.target.value)}
            onKeyDown={handleKey}
            autoFocus
          />
        </div>

        <div className="f-group" style={{ marginBottom: 4 }}>
          <label>Worker Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            value={wpass}
            onChange={(e) => setWpass(e.target.value)}
            onKeyDown={handleKey}
          />
        </div>

        <div style={{ fontSize: 11.5, color: "#bbb", marginBottom: 18, marginTop: 8 }}>
          <b style={{ color: "#888" }}>Worker ID:</b> W001 &nbsp;|&nbsp;
          <b style={{ color: "#888" }}>Password:</b> worker@123
        </div>

        <div className="modal-actions" style={{ justifyContent: "space-between" }}>
          <button className="btn-cancel-modal" onClick={onClose}>Cancel</button>
          <button className="btn-save-modal" onClick={handleCheck}>Access Inventory</button>
        </div>
      </div>
    </div>
  );
}

export default WorkerAuth;
