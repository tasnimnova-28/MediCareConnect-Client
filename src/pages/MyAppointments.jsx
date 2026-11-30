
import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

function MyAppointments() {
  const { user, loading: authLoading } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelError, setCancelError] = useState("");
  const [cancelSuccess, setCancelSuccess] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (authLoading) return;

      if (!user) {
        setError("Please log in to view your appointments.");
        setLoading(false);
        return;
      }

      try {
        setError("");
        setLoading(true);

        const token = await user.getIdToken();

        const response = await fetch(
          "http://localhost:5001/api/appointments/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load appointments.");
        }

        setAppointments(data.appointments || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [user, authLoading]);

  // Cancel an appointment
  const handleCancelAppointment = async (appointmentId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    try {
      setCancelError("");
      setCancelSuccess("");
      setCancellingId(appointmentId);

      const token = await user.getIdToken();

      const response = await fetch(
        `http://localhost:5001/api/appointments/${appointmentId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to cancel appointment.");
      }

      setAppointments((prevAppointments) =>
        prevAppointments.map((appointment) =>
          appointment._id === appointmentId
            ? { ...appointment, status: "cancelled" }
            : appointment
        )
      );

      setCancelSuccess("Appointment cancelled successfully.");
    } catch (err) {
      setCancelError(err.message || "Something went wrong.");
    } finally {
      setCancellingId(null);
    }
  };

  // Get badge color according to appointment status
  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return "badge-warning";
      case "confirmed":
        return "badge-success";
      case "rejected":
        return "badge-error";
      case "cancelled":
        return "badge-ghost";
      case "completed":
        return "badge-info";
      default:
        return "badge-neutral";
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center px-4">
        <div className="alert alert-error max-w-md">
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-primary">
            My Appointments
          </h1>

          <p className="text-base-content/70 mt-2">
            Manage and keep track of your healthcare appointments.
          </p>
        </div>

        {cancelSuccess && (
          <div className="alert alert-success mb-6">
            <span>{cancelSuccess}</span>
          </div>
        )}

        {cancelError && (
          <div className="alert alert-error mb-6">
            <span>{cancelError}</span>
          </div>
        )}

        {appointments.length === 0 ? (
          <div className="bg-base-100 rounded-2xl shadow-sm p-10 text-center">
            <h2 className="text-xl font-semibold mb-2">
              No appointments yet
            </h2>

            <p className="text-base-content/70">
              You haven't booked any appointments yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {appointments.map((appointment) => (
              <div
                key={appointment._id}
                className="bg-base-100 rounded-2xl shadow-md p-6 border border-base-300"
              >
                <div className="flex justify-between items-start gap-4 mb-5">
                  <div>
                    <h2 className="text-xl font-bold">
                      {appointment.doctorName}
                    </h2>

                    <p className="text-sm text-base-content/60 mt-1">
                      Appointment with your doctor
                    </p>
                  </div>

                  <span
                    className={`badge badge-lg ${getStatusBadge(
                      appointment.status
                    )}`}
                  >
                    {appointment.status}
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  <p>
                    <span className="font-semibold">Date:</span>{" "}
                    {appointment.date}
                  </p>

                  <p>
                    <span className="font-semibold">Time:</span>{" "}
                    {appointment.time}
                  </p>

                  <p>
                    <span className="font-semibold">Patient:</span>{" "}
                    {appointment.patientName}
                  </p>

                  <p>
                    <span className="font-semibold">Phone:</span>{" "}
                    {appointment.patientPhone}
                  </p>

                  <div>
                    <p className="font-semibold mb-1">Reason for visit:</p>

                    <p className="text-base-content/70">
                      {appointment.reason || "No reason provided"}
                    </p>
                  </div>
                </div>

                {appointment.status === "pending" && (
                  <button
                    className="btn btn-error btn-outline btn-sm mt-6"
                    onClick={() =>
                      handleCancelAppointment(appointment._id)
                    }
                    disabled={cancellingId === appointment._id}
                  >
                    {cancellingId === appointment._id ? (
                      <>
                        <span className="loading loading-spinner loading-xs"></span>
                        Cancelling...
                      </>
                    ) : (
                      "Cancel Appointment"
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

export default MyAppointments;
