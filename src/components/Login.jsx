import { useState } from "react";

const registeredAccounts = [
  { username: "admin", password: "nithish123", name: "Admin" }
];

function Login({ onLogin }) {
  const [screen,   setScreen]   = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginErr, setLoginErr] = useState(false);
  const [fullname,  setFullname]  = useState("");
  const [regUser,   setRegUser]   = useState("");
  const [regPass,   setRegPass]   = useState("");
  const [regPass2,  setRegPass2]  = useState("");
  const [signupErr, setSignupErr] = useState("");
  const [signupOk,  setSignupOk]  = useState("");
  const [suggested, setSuggested] = useState("");

  function handleLogin() {
    const match = registeredAccounts.find(
      (a) => a.username === username.trim() && a.password === password
    );
    if (match) {
      setLoginErr(false);
      onLogin(match.name || match.username);
    } else {
      setLoginErr(true);
      setPassword("");
    }
  }

  function handleFullnameChange(val) {
    setFullname(val);
    const parts = val.trim().toLowerCase().split(" ").filter(Boolean);
    if (parts.length >= 2) setSuggested(parts[0] + "_" + parts[parts.length - 1]);
    else if (parts.length === 1) setSuggested(parts[0] + Math.floor(Math.random() * 99 + 1));
    else setSuggested("");
  }

  function handleSignup() {
    setSignupErr(""); setSignupOk("");
    if (!regUser.trim()) { setSignupErr("Please enter a username."); return; }
    if (regUser.trim().length < 3) { setSignupErr("Username must be at least 3 characters."); return; }
    if (!regPass || regPass.length < 4) { setSignupErr("Password must be at least 4 characters."); return; }
    if (regPass !== regPass2) { setSignupErr("Passwords do not match."); setRegPass2(""); return; }
    const exists = registeredAccounts.find((a) => a.username === regUser.trim());
    if (exists) { setSignupErr("Username already taken. Choose another."); return; }
    const newAcc = { username: regUser.trim(), password: regPass, name: fullname.trim() || regUser.trim() };
    registeredAccounts.push(newAcc);
    setSignupOk("Account created! Welcome, " + newAcc.name + ". Logging you in...");
    setTimeout(() => onLogin(newAcc.name), 1200);
  }

  function goToSignup() {
    setLoginErr(false); setSignupErr(""); setSignupOk("");
    setFullname(""); setRegUser(""); setRegPass(""); setRegPass2(""); setSuggested("");
    setScreen("signup");
  }

  function goToLogin() {
    setSignupErr(""); setSignupOk(""); setLoginErr(false); setScreen("login");
  }

  if (screen === "login") {
    return (
      <div className="login-screen">
        <div className="login-box">
          <div className="login-logo">📦</div>
          <div className="login-company-title">Nithish Inventory Management Services Pvt. Ltd.</div>
          <div className="login-company-sub">Warehouse &amp; Supply Chain Management</div>
          <hr className="login-divider" />
          <h2>Sign In</h2>
          <p style={{textAlign:"center",fontSize:12,color:"#aaa",margin:"2px 0 18px 0"}}>Enter your credentials to access the system</p>
          {loginErr && <div className="login-error">Incorrect username or password. Please try again.</div>}
          <label>Username</label>
          <input type="text" placeholder="Enter username" value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
          <label>Password</label>
          <input type="password" placeholder="Enter password" value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
          <button className="login-btn" onClick={handleLogin}>Login</button>
          <div className="login-hint">
            Demo credentials:<br />
            <b>Username:</b> admin &nbsp;|&nbsp; <b>Password:</b> nithish123
          </div>
          <div className="create-account-link">
            Don't have an account? <a onClick={goToSignup} style={{cursor:"pointer"}}>Create new account</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login-screen">
      <div className="signup-box">
        <div className="login-logo">📦</div>
        <div className="login-company-title">Nithish Inventory Management Services Pvt. Ltd.</div>
        <div className="login-company-sub">Warehouse &amp; Supply Chain Management</div>
        <hr className="login-divider" />
        <h2>Create Account</h2>
        <p style={{textAlign:"center",fontSize:12,color:"#aaa",margin:"2px 0 18px 0"}}>Register to access the warehouse system</p>
        {signupErr && <div className="signup-error" style={{display:"block"}}>{signupErr}</div>}
        {signupOk  && <div className="signup-success" style={{display:"block"}}>{signupOk}</div>}
        {suggested && (
          <div className="suggested-username">
            Suggested username: <b onClick={() => setRegUser(suggested)} style={{cursor:"pointer"}}>{suggested}</b> (click to use)
          </div>
        )}
        <label>Full Name</label>
        <input type="text" placeholder="e.g. Nithish Kumar" value={fullname}
          onChange={(e) => handleFullnameChange(e.target.value)} />
        <label>Username *</label>
        <input type="text" placeholder="Choose a username" value={regUser}
          onChange={(e) => setRegUser(e.target.value)} />
        <label>Password *</label>
        <input type="password" placeholder="Create a password" value={regPass}
          onChange={(e) => setRegPass(e.target.value)} />
        <label>Confirm Password *</label>
        <input type="password" placeholder="Re-enter your password" value={regPass2}
          onChange={(e) => setRegPass2(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSignup()} />
        <button className="signup-btn" onClick={handleSignup}>Create Account</button>
        <div className="back-to-login">
          Already have an account? <a onClick={goToLogin} style={{cursor:"pointer"}}>Sign in here</a>
        </div>
      </div>
    </div>
  );
}

export default Login;
