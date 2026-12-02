
import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Link } from "react-router-dom";

function AdminDashboard() {
  const { user, role, getAdminToken } = useAuth();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState("");
  const [updatingUser, setUpdatingUser] = useState(null);

  // Fetch appointment statistics
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = await getAdminToken();

        const response = await fetch(
          "http://localhost:5001/api/admin/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load statistics.");
        }

        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (user && role === "admin") {
      fetchStats();
    }
  }, [user, role, getAdminToken]);

  // Fetch registered users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = await getAdminToken();

        const response = await fetch(
          "http://localhost:5001/api/admin/users",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load users.");
        }

        setUsers(data.users);
      } catch (err) {
        setUsersError(err.message);
      } finally {
        setUsersLoading(false);
      }
    };

    if (user && role === "admin") {
      fetchUsers();
    }
  }, [user, role, getAdminToken]);

  // Suspend or reactivate a user
  const handleUserStatus = async (uid, currentStatus) => {
    const action = currentStatus ? "reactivate" : "suspend";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} this user?`
    );

    if (!confirmed) return;

    try {
      setUpdatingUser(uid);

      const token = await getAdminToken();

      const response = await fetch(
        `http://localhost:5001/api/admin/users/${uid}/status`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            disabled: !currentStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update user.");
      }

      setUsers((previousUsers) =>
        previousUsers.map((item) =>
          item.uid === uid
            ? { ...item, disabled: data.disabled }
            : item
        )
      );

      alert(data.message);
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingUser(null);
    }
  };

  // Delete a user
  const handleDeleteUser = async (uid, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete ${name}? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setUpdatingUser(uid);

      const token = await getAdminToken();

      const response = await fetch(
        `http://localhost:5001/api/admin/users/${uid}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete user.");
      }

      setUsers((previousUsers) =>
        previousUsers.filter((item) => item.uid !== uid)
      );

      alert("User deleted successfully!");
    } catch (err) {
      console.error("Delete user error:", err);
      alert(err.message);
    } finally {
      setUpdatingUser(null);
    }
  };

  if (loading) {
    return (
      <p className="text-center py-10">
        Loading admin dashboard...
      </p>
    );
  }

  if (role !== "admin") {
    return (
      <p className="text-center py-10">
        Access denied. Admins only.
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center py-10 text-red-500">
        {error}
      </p>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">
        Admin Dashboard
      </h1>

      <p className="text-gray-500 mb-8">
        Welcome, {user?.displayName || user?.email}
      </p>
      <div className="mb-8">
  <Link
    to="/admin/doctors"
    className="btn btn-primary rounded-lg"
  >
    Manage Doctors
  </Link>
</div>

      {/* Appointment Overview */}
      <h2 className="text-xl font-semibold mb-4">
        Appointment Overview
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[
          ["Total Appointments", stats.totalAppointments],
          ["Pending", stats.pending],
          ["Confirmed", stats.confirmed],
          ["Completed", stats.completed],
          ["Cancelled", stats.cancelled],
          ["Rejected", stats.rejected],
        ].map(([label, value]) => (
          <div
            key={label}
            className="bg-white shadow rounded-xl p-6"
          >
            <p className="text-gray-500">{label}</p>
            <h3 className="text-3xl font-bold mt-2">
              {value}
            </h3>
          </div>
        ))}
      </div>

      {/* Manage Users */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-4">
          Manage Users
        </h2>

        {usersLoading ? (
          <p className="py-5">Loading users...</p>
        ) : usersError ? (
          <p className="text-red-500 py-5">{usersError}</p>
        ) : users.length === 0 ? (
          <p className="py-5">No users found.</p>
        ) : (
          <div className="overflow-x-auto bg-white shadow rounded-xl">
            <table className="table w-full">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Account Status</th>
                  <th>Email Verified</th>
                  <th>Joined</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map((item) => (
                  <tr key={item.uid}>
                    <td>{item.name}</td>
                    <td>{item.email}</td>

                    <td>
                      <span
                        className={
                          item.disabled
                            ? "text-red-500 font-semibold"
                            : "text-green-600 font-semibold"
                        }
                      >
                        {item.disabled ? "Suspended" : "Active"}
                      </span>
                    </td>

                    <td>
                      {item.emailVerified ? "Yes" : "No"}
                    </td>

                    <td>
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>

                    <td>
                      {item.uid === user.uid ? (
                        <span className="text-gray-400 text-sm">
                          Current Admin
                        </span>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              handleUserStatus(item.uid, item.disabled)
                            }
                            disabled={updatingUser === item.uid}
                            className={`btn btn-sm rounded-lg ${
                              item.disabled
                                ? "btn-success"
                                : "btn-warning"
                            }`}
                          >
                            {updatingUser === item.uid
                              ? "Updating..."
                              : item.disabled
                              ? "Reactivate"
                              : "Suspend"}
                          </button>

                          <button
                            onClick={() =>
                              handleDeleteUser(item.uid, item.name)
                            }
                            disabled={updatingUser === item.uid}
                            className="btn btn-error btn-sm rounded-lg"
                          >
                            {updatingUser === item.uid
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
