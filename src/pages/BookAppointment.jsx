
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { User, Stethoscope } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

function BookAppointment() {
  const { user } = useAuth();

  const [searchParams] = useSearchParams();
  const doctorId = searchParams.get("doctorId");

  const [doctors, setDoctors] = useState([]);
  const [doctorsLoading, setDoctorsLoading] = useState(true);
  const [doctorsError, setDoctorsError] = useState("");

  const [formData, setFormData] = useState({
    patientName: "",
    patientEmail: "",
    patientPhone: "",
    doctor: doctorId || "",
    date: "",
    time: "",
    reason: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Booked slot information
  const [bookedTimes, setBookedTimes] = useState([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [availabilityError, setAvailabilityError] = useState("");

  // Fetch doctors from MongoDB
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setDoctorsLoading(true);
        setDoctorsError("");

        const response = await fetch(
          "http://localhost:5001/api/doctors"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load doctors.");
        }

        setDoctors(Array.isArray(data) ? data : data.doctors || []);
      } catch (error) {
        setDoctorsError(error.message || "Unable to load doctors.");
      } finally {
        setDoctorsLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  // Find the selected doctor
  const selectedDoctor = doctors.find(
    (doctor) =>
      String(doctor.legacyId ?? doctor._id) === formData.doctor
  );

  // Default appointment slots
  const defaultTimeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
  ];

  // Use doctor's own slots when available
  const timeSlots =
    selectedDoctor?.slots?.length > 0
      ? selectedDoctor.slots
      : defaultTimeSlots;

  // Fetch booked slots whenever doctor or date changes
  useEffect(() => {
    if (!formData.doctor || !formData.date) {
      setBookedTimes([]);
      setAvailabilityLoading(false);
      setAvailabilityError("");
      return;
    }

    let isActive = true;

    const fetchBookedSlots = async () => {
      try {
        setAvailabilityLoading(true);
        setAvailabilityError("");
        setBookedTimes([]);

        const params = new URLSearchParams({
          doctorId: formData.doctor,
          date: formData.date,
        });

        const response = await fetch(
          `http://localhost:5001/api/appointments/availability?${params}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to check appointment availability."
          );
        }

        if (isActive) {
          setBookedTimes(data.bookedTimes || []);
        }
      } catch (error) {
        if (isActive) {
          setAvailabilityError(
            error.message || "Unable to check available slots."
          );
        }
      } finally {
        if (isActive) {
          setAvailabilityLoading(false);
        }
      }
    };

    fetchBookedSlots();

    return () => {
      isActive = false;
    };
  }, [formData.doctor, formData.date]);

  // Get today's date in local time
  const today = new Date();

  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
      ...(name === "doctor" || name === "date" ? { time: "" } : {}),
    }));

    setMessage("");
  };

  // Handle appointment booking
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      setMessage("Please log in before booking an appointment.");
      return;
    }

    if (!selectedDoctor) {
      setMessage("Please select a valid doctor.");
      return;
    }

    if (!selectedDoctor.available) {
      setMessage("This doctor is currently unavailable.");
      return;
    }

    if (!formData.time) {
      setMessage("Please select an appointment time.");
      return;
    }

    if (availabilityLoading || availabilityError) {
      setMessage("Please wait until appointment availability is checked.");
      return;
    }

    if (bookedTimes.includes(formData.time)) {
      setMessage("This time slot is already booked. Please choose another.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const token = await user.getIdToken();

      const selectedDoctorId =
        selectedDoctor.legacyId ?? selectedDoctor._id;

      const response = await fetch(
        "http://localhost:5001/api/appointments",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            patientName: formData.patientName,
            patientEmail: formData.patientEmail,
            patientPhone: formData.patientPhone,
            doctorId: String(selectedDoctorId),
            doctorName: selectedDoctor.name,
            date: formData.date,
            time: formData.time,
            reason: formData.reason,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to book appointment.");
      }

      setMessage("Appointment booked successfully!");

      setFormData({
        patientName: "",
        patientEmail: "",
        patientPhone: "",
        doctor: "",
        date: "",
        time: "",
        reason: "",
      });
    } catch (error) {
      setMessage(
        error.message || "Something went wrong. Please try again."
      );

      // Refresh availability after a booking error
      if (error.message.includes("already booked")) {
        setFormData((previousData) => ({
          ...previousData,
          time: "",
        }));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <p className="mb-2 font-semibold text-blue-600">
            MEDICARE CONNECT
          </p>

          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Book Your Appointment
          </h1>

          <p className="mt-3 text-slate-500">
            Schedule your visit with a trusted doctor.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Patient Information */}
            <div>
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <User size={20} className="text-blue-600" />
                Patient Information
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="patientName"
                    value={formData.patientName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="patientEmail"
                    value={formData.patientEmail}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="patientPhone"
                    value={formData.patientPhone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Appointment Information */}
            <div>
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <Stethoscope size={20} className="text-blue-600" />
                Appointment Information
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Select Doctor
                  </label>

                  <select
                    name="doctor"
                    value={formData.doctor}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    required
                    disabled={doctorsLoading || !!doctorsError}
                  >
                    <option value="">
                      {doctorsLoading
                        ? "Loading doctors..."
                        : "Choose a doctor"}
                    </option>

                    {doctors
                      .filter((doctor) => doctor.available)
                      .map((doctor) => (
                        <option
                          key={doctor._id}
                          value={String(doctor.legacyId ?? doctor._id)}
                        >
                          {doctor.name} - {doctor.specialty}
                        </option>
                      ))}
                  </select>

                  {doctorsError && (
                    <p className="mt-2 text-sm text-red-500">
                      {doctorsError}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Appointment Date
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={localToday}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>

              {/* Time Slots */}
              <div className="mt-5">
                <label className="mb-3 block text-sm font-medium text-slate-700">
                  Select Appointment Time
                </label>

                {!formData.doctor || !formData.date ? (
                  <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                    Please select a doctor and date to see available time slots.
                  </p>
                ) : availabilityLoading ? (
                  <p className="rounded-xl bg-blue-50 p-4 text-sm text-blue-700">
                    Checking available time slots...
                  </p>
                ) : availabilityError ? (
                  <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
                    {availabilityError}
                  </p>
                ) : (
                  <>
                    <div className="mb-3 flex flex-wrap gap-4 text-xs">
                      <span className="flex items-center gap-2 text-green-700">
                        <span className="h-3 w-3 rounded-full bg-green-500"></span>
                        Available
                      </span>

                      <span className="flex items-center gap-2 text-red-600">
                        <span className="h-3 w-3 rounded-full bg-red-400"></span>
                        Booked
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {timeSlots.map((slot) => {
                        const isBooked = bookedTimes.includes(slot);
                        const isSelected = formData.time === slot;

                        return (
                          <button
                            key={slot}
                            type="button"
                            disabled={isBooked}
                            onClick={() => {
                              setFormData((previousData) => ({
                                ...previousData,
                                time: slot,
                              }));
                            }}
                            className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
                              isBooked
                                ? "cursor-not-allowed border-red-200 bg-red-50 text-red-400 line-through"
                                : isSelected
                                  ? "border-blue-600 bg-blue-600 text-white"
                                  : "border-green-200 bg-green-50 text-green-700 hover:border-green-400"
                            }`}
                          >
                            {slot}
                            {isBooked && (
                              <span className="mt-1 block text-xs no-underline">
                                Booked
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {timeSlots.length > 0 &&
                      bookedTimes.length >= timeSlots.length && (
                        <p className="mt-3 text-sm text-red-500">
                          All appointment slots are booked for this date.
                        </p>
                      )}
                  </>
                )}
              </div>

              {/* Reason */}
              <div className="mt-5">
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Reason for Visit
                </label>

                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Briefly describe your symptoms or reason for consultation..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {message && (
              <p className="rounded-xl bg-blue-50 p-3 text-sm text-blue-700">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={
                !formData.time ||
                loading ||
                doctorsLoading ||
                !selectedDoctor ||
                !selectedDoctor.available ||
                availabilityLoading ||
                !!availabilityError ||
                bookedTimes.includes(formData.time)
              }
              className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {loading ? "Booking..." : "Confirm Appointment"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BookAppointment;
