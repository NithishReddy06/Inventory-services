import { useState, useEffect } from "react";
import "./App.css";
import { INITIAL_PRODUCTS } from "./data";
import Login      from "./components/Login";
import Navbar     from "./components/Navbar";
import Home       from "./components/Home";
import Customer   from "./components/Customer";
import Inventory  from "./components/Inventory";
import WorkerAuth from "./components/WorkerAuth";
import Toast      from "./components/Toast";

function App() {
  const [loggedIn,        setLoggedIn]        = useState(false);
  const [page,            setPage]            = useState("home");
  const [products,        setProducts]        = useState(INITIAL_PRODUCTS);
  const [orders,          setOrders]          = useState([]);
  const [toast,           setToast]           = useState("");
  const [showWorkerAuth,  setShowWorkerAuth]  = useState(false);
  const [workerUnlocked,  setWorkerUnlocked]  = useState(false);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  function handleLogout() {
    setLoggedIn(false);
    setWorkerUnlocked(false);
    setShowWorkerAuth(false);
    setPage("home");
  }

  function handleInventoryClick() {
    if (workerUnlocked) {
      setPage("inventory");
    } else {
      setShowWorkerAuth(true);
    }
  }

  function handleWorkerSuccess() {
    setWorkerUnlocked(true);
    setShowWorkerAuth(false);
    setPage("inventory");
    setToast("Welcome, Worker W001! Access granted.");
  }

  if (!loggedIn) {
    return <Login onLogin={(name) => { setLoggedIn(true); setToast('Welcome, ' + name + '!'); }} />;
  }

  return (
    <div>
      <Navbar
        page={page}
        setPage={setPage}
        onLogout={handleLogout}
        onInventoryClick={handleInventoryClick}
      />

      {page === "home" && (
        <Home products={products} orders={orders} setPage={setPage} />
      )}

      {page === "customer" && (
        <Customer
          products={products}
          setProducts={setProducts}
          orders={orders}
          setOrders={setOrders}
          setPage={setPage}
          showToast={setToast}
        />
      )}

      {page === "inventory" && (
        <Inventory
          products={products}
          setProducts={setProducts}
          setPage={setPage}
          showToast={setToast}
        />
      )}

      <div className="footer">
        &copy; 2024 <strong>Nithish Inventory Management Services Pvt. Ltd.</strong>
        &nbsp;|&nbsp; Vellore, Tamil Nadu &nbsp;|&nbsp; All rights reserved
      </div>

      {showWorkerAuth && (
        <WorkerAuth
          onSuccess={handleWorkerSuccess}
          onClose={() => setShowWorkerAuth(false)}
        />
      )}

      {toast && <Toast message={toast} />}
    </div>
  );
}

export default App;
