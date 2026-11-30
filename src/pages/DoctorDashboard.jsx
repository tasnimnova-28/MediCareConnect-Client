
import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

function DoctorDashboard() {
  const { user, role, loading: authLoading } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  // Fetch doctor appointments
  useEffect(() => {
    const fetchDoctorAppointments = async () => {
      if (authLoading) return;

      if (!user || role !== "doctor") {
        setError("Access denied. Doctor account required.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const token = await user.getIdToken();

        const response = await fetch(
          "http://localhost:5001/api/appointments/doctor/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load appointments."
          );
        }

        setAppointments(data.appointments || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctorAppointments();
  }, [user, role, authLoading]);

  // Confirm appointment
  const handleConfirm = async (appointmentId) => {
    try {
      setActionLoading(appointmentId);
      setActionMessage("");

      const token = await user.getIdToken();

      const response = await fetch(
        `http://localhost:5001/api/appointments/${appointmentId}/confirm`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to confirm appointment."
        );
      }

      setAppointments((previousAppointments) =>
        previousAppointments.map((appointment) =>
          appointment._id === appointmentId
            ? data.appointment
            : appointment
        )
      );

      setActionMessage("Appointment confirmed successfully!");
    } catch (err) {
      setActionMessage(err.message || "Something went wrong.");
    } finally {
      setActionLoading("");
    }
  };

  // Reject appointment
  const handleReject = async (appointmentId) => {
    try {
      setActionLoading(appointmentId);
      setActionMessage("");

      const token = await user.getIdToken();

      const response = await fetch(
        `http://localhost:5001/api/appointments/${appointmentId}/reject`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to reject appointment."
        );
      }

      setAppointments((previousAppointments) =>
        previousAppointments.map((appointment) =>
          appointment._id === appointmentId
            ? data.appointment
            : appointment
        )
      );

      setActionMessage("Appointment rejected successfully!");
    } catch (err) {
      setActionMessage(err.message || "Something went wrong.");
    } finally {
      setActionLoading("");
    }
  };

  // Complete appointment
  const handleComplete = async (appointmentId) => {
    try {
      setActionLoading(appointmentId);
      setActionMessage("");

      const token = await user.getIdToken();

      const response = await fetch(
        `http://localhost:5001/api/appointments/${appointmentId}/complete`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to complete appointment."
        );
      }

      setAppointments((previousAppointments) =>
        previousAppointments.map((appointment) =>
          appointment._id === appointmentId
            ? data.appointment
            : appointment
        )
      );

      setActionMessage("Appointment marked as completed!");
    } catch (err) {
      setActionMessage(err.message || "Something went wrong.");
    } finally {
      setActionLoading("");
    }
  };

  // Loading screen
  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  // Error screen
  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center px-4">
        <div className="alert alert-error max-w-md">
          <span>{error}</span>
        </div>
      </div>
    );
  }

  // Appointment statistics
  const pendingCount = appointments.filter(
    (appointment) => appointment.status === "pending"
  ).length;

  const confirmedCount = appointments.filter(
    (appointment) => appointment.status === "confirmed"
  ).length;

  const completedCount = appointments.filter(
    (appointment) => appointment.status === "completed"
  ).length;

  const stats = [
    {
      title: "Total Appointments",
      count: appointments.length,
      color: "text-primary",
    },
    {
      title: "Pending",
      count: pendingCount,
      color: "text-warning",
    },
    {
      title: "Confirmed",
      count: confirmedCount,
      color: "text-success",
    },
    {
      title: "Completed",
      count: completedCount,
      color: "text-info",
    },
  ];

  return (
    <div className="min-h-screen bg-base-200 py-12 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-primary">
            Doctor Dashboard
          </h1>

          <p className="text-base-content/70 mt-2">
            Welcome back, {user?.displayName || "Dr. Sarah Ahmed"}!
          </p>

          <p className="text-sm text-base-content/60 mt-1">
            Manage your patient appointments here.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-base-100 rounded-2xl shadow-sm border border-base-300 p-6"
            >
              <p className="text-sm text-base-content/60">
                {stat.title}
              </p>

              <h2 className={`text-3xl font-bold mt-3 ${stat.color}`}>
                {stat.count}
              </h2>
            </div>
          ))}
        </div>

        {/* Appointment List */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold">
            Patient Appointments
          </h2>

          <p className="text-base-content/60 mt-1">
            Your assigned appointments and patient information.
          </p>
        </div>

        {actionMessage && (
          <div className="alert alert-info mb-5">
            <span>{actionMessage}</span>
          </div>
        )}

        {appointments.length === 0 ? (
          <div className="bg-base-100 rounded-2xl shadow-sm p-10 text-center">
            <h3 className="text-xl font-semibold mb-2">
              No appointments yet
            </h3>

            <p className="text-base-content/70">
              You don't have any patient appointments at the moment.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {appointments.map((appointment) => (
              <div
                key={appointment._id}
                className="bg-base-100 rounded-2xl shadow-md p-6 border border-base-300"
              >
                {/* Patient Information Header */}
                <div className="flex justify-between items-start gap-4 mb-5">
                  <div>
                    <h3 className="text-xl font-bold">
                      {appointment.patientName}
                    </h3>

                    <p className="text-sm text-base-content/60 mt-1">
                      Patient appointment
                    </p>
                  </div>

                  {/* Appointment Status */}
                  <span
                    className={`badge badge-lg ${
                      appointment.status === "confirmed"
                        ? "badge-success"
                        : appointment.status === "rejected"
                        ? "badge-error"
                        : appointment.status === "cancelled"
                        ? "badge-error"
                        : appointment.status === "completed"
                        ? "badge-info"
                        : "badge-warning"
                    }`}
                  >
                    {appointment.status}
                  </span>
                </div>

                {/* Patient Details */}
                <div className="space-y-3 text-sm">
                  <p>
                    <span className="font-semibold">Patient Email:</span>{" "}
                    {appointment.patientEmail}
                  </p>

                  <p>
                    <span className="font-semibold">Phone:</span>{" "}
                    {appointment.patientPhone}
                  </p>

                  <p>
                    <span className="font-semibold">Date:</span>{" "}
                    {appointment.date}
                  </p>

                  <p>
                    <span className="font-semibold">Time:</span>{" "}
                    {appointment.time}
                  </p>

                  <div>
                    <p className="font-semibold mb-1">
                      Reason for visit:
                    </p>

                    <p className="text-base-content/70">
                      {appointment.reason || "No reason provided"}
                    </p>
                  </div>
                </div>

                {/* Confirm and Reject Buttons */}
                {appointment.status === "pending" && (
                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => handleConfirm(appointment._id)}
                      disabled={actionLoading === appointment._id}
                      className="btn btn-success btn-sm"
                    >
                      {actionLoading === appointment._id ? (
                        <span className="loading loading-spinner loading-xs"></span>
                      ) : (
                        "Confirm"
                      )}
                    </button>

                    <button
                      onClick={() => handleReject(appointment._id)}
                      disabled={actionLoading === appointment._id}
                      className="btn btn-error btn-sm"
                    >
                      {actionLoading === appointment._id ? (
                        <span className="loading loading-spinner loading-xs"></span>
                      ) : (
                        "Reject"
                      )}
                    </button>
                  </div>
                )}

                {/* Complete Button */}
                {appointment.status === "confirmed" && (
                  <button
                    onClick={() => handleComplete(appointment._id)}
                    disabled={actionLoading === appointment._id}
                    className="btn btn-info btn-sm mt-5"
                  >
                    {actionLoading === appointment._id ? (
                      <span className="loading loading-spinner loading-xs"></span>
                    ) : (
                      "Mark as Completed"
                    )}
                  </button>
                )}

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DoctorDashboard;
