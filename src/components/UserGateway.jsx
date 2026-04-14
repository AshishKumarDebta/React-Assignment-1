function AdminPanel() {
  return <div>Admin Panel</div>;
}

function UserGateway() {
  const user = { name: "Alex", role: "admin", status: "active" };

  if (user.status === "suspended") {
    return <div>Contact Support</div>;
  }

  if (user.role === "admin") {
    return <AdminPanel />;
  }

  return <div>Welcome {user.name}</div>;
}

export default UserGateway;