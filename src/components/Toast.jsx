function Toast({ message }) {
  if (!message) return null;
  return <div className="toast-msg">{message}</div>;
}

export default Toast;
