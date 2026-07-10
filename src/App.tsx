import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
const filteredUsers = users.filter(
  (user) =>
    search === "" ||
    user.name.toLowerCase().includes(search.toLowerCase())
);

useEffect(() => {
async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    setUsers(data);
    setLoading(false);
  }catch (error) {
    setError("Error loading users");
    setLoading(false);
  }
 
}

  getUsers();
}, []);

 return (
  <div>
    <h1>Users App</h1>
<input
  type="text"
  placeholder="Search users..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
{loading && <p>Loading users...</p>}
{error && <p>{error}</p>}
    {filteredUsers.map((user) => (
      <div className="user-card" key={user.id}>
  <h3>{user.name}</h3>
  <p>📧 {user.email}</p>
  <p>🏙️ {user.address.city}</p>
  <p>🏢 {user.company.name}</p>
</div>
    ))}
  </div>
);
}

export default App;