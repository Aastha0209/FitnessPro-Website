import React, { useEffect, useState } from "react";
import axios from "axios";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [error, setError] = useState("");

  const fetchUsers = () => {
    axios
      .get("http://localhost/gym-fitness-backend/get_users.php")
      .then((res) => setUsers(res.data.data))
      .catch(() => setError("Failed to fetch users"));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      axios
        .post("http://localhost/gym-fitness-backend/manage_user.php", {
          action: "delete",
          id,
        })
        .then(() => fetchUsers());
    }
  };

  const updateUser = () => {
    axios
      .post("http://localhost/gym-fitness-backend/manage_user.php", {
        action: "update",
        id: editUser.id,
        name: editUser.name,
        email: editUser.email,
      })
      .then(() => {
        setEditUser(null);
        fetchUsers();
      });
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Manage Users</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th style={{ width: "180px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) =>
            editUser?.id === user.id ? (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>
                  <input
                    value={editUser.name}
                    onChange={(e) =>
                      setEditUser({ ...editUser, name: e.target.value })
                    }
                  />
                </td>
                <td>
                  <input
                    value={editUser.email}
                    onChange={(e) =>
                      setEditUser({ ...editUser, email: e.target.value })
                    }
                  />
                </td>
                <td>
                  <button className="btn btn-success btn-sm me-2" onClick={updateUser}>
                    Save
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setEditUser(null)}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ) : (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => setEditUser(user)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteUser(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageUsers;