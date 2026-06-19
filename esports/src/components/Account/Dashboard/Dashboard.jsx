import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (!token) {
      navigate("/");
      return;
    }

    const parsedUser = storedUser ? JSON.parse(storedUser) : null;
    setUser(parsedUser);

    // 🔥 NOW NO ROLE CHECK - ALWAYS FETCH USERS
    axios
      .get("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.log("API Error:", err.response?.data || err.message);
      });
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="container">
      <div className="main-dashboard m-5 p-5 bg-white text-black rounded-4">
        <h1>Dashboard</h1>

        {user ? (
          <>
            <h2>Welcome {user.name} 🎉</h2>

            <p>
              <strong>Email:</strong> {user.email}
            </p>

            <p>
              <strong>Role:</strong> {user.role}
            </p>

            <hr />

            <h3>All Users</h3>

            <table className="table table-bordered mt-3">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Created At</th>
                </tr>
              </thead>

              <tbody>
                {users.length > 0 ? (
                  users.map((u) => (
                    <tr key={u._id}>
                      <td>
                        {u.name}{" "}
                        {user && String(u._id) === String(user._id) && (
                          <span className="text-primary ms-2">(You)</span>
                        )}
                      </td>

                      <td>{u.email}</td>
                      <td>{u.role}</td>
                      <td>
                        {u.createdAt
                          ? new Date(u.createdAt).toLocaleDateString()
                          : "-"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <button
              className="primary-button py-2 px-4 border-0 mt-3"
              onClick={logout}
            >
              Logout
            </button>
          </>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
}