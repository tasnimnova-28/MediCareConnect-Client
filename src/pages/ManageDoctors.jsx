
import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

const API_URL = "http://localhost:5001/api/doctors";

const emptyForm = {
  name: "",
  specialty: "",
  degree: "",
  qualifications: "",
  experience: 0,
  fee: "",
  location: "",
  image: "",
  about: "",
  slots: "",
  available: true,
};

function ManageDoctors() {
  const { user, role, getAdminToken } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  // Fetch doctors from MongoDB
  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load doctors.");
      }

      setDoctors(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  // Add or update doctor
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const token = await getAdminToken();

      const doctorData = {
        ...form,
        experience: Number(form.experience),
        fee: Number(form.fee),
        slots: form.slots
          .split(",")
          .map((slot) => slot.trim())
          .filter(Boolean),
      };

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(doctorData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save doctor.");
      }

      alert(
        editingId
          ? "Doctor updated successfully!"
          : "Doctor added successfully!"
      );

      resetForm();
      await fetchDoctors();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Load doctor information into form for editing
  const handleEdit = (doctor) => {
    setEditingId(doctor._id);

    setForm({
      name: doctor.name || "",
      specialty: doctor.specialty || "",
      degree: doctor.degree || "",
      qualifications: doctor.qualifications || "",
      experience: doctor.experience || 0,
      fee: doctor.fee ?? "",
      location: doctor.location || "",
      image: doctor.image || "",
      about: doctor.about || "",
      slots: (doctor.slots || []).join(", "),
      available: doctor.available ?? true,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete doctor
  const handleDelete = async (doctor) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${doctor.name}?`
    );

    if (!confirmed) return;

    try {
      const token = await getAdminToken();

      const response = await fetch(`${API_URL}/${doctor._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete doctor.");
      }

      alert("Doctor deleted successfully!");
      await fetchDoctors();
    } catch (err) {
      alert(err.message);
    }
  };

  // Search doctors
  const filteredDoctors = doctors.filter((doctor) => {
    const searchText = search.toLowerCase();

    return (
      doctor.name?.toLowerCase().includes(searchText) ||
      doctor.specialty?.toLowerCase().includes(searchText) ||
      doctor.location?.toLowerCase().includes(searchText)
    );
  });

  if (role !== "admin") {
    return (
      <p className="text-center py-10">
        Access denied. Admins only.
      </p>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            Manage Doctors
          </h1>
          <p className="text-gray-500 mt-2">
            Add, update, and manage doctors in MediCare Connect.
          </p>
        </div>

        <button
          onClick={resetForm}
          className="btn btn-outline rounded-lg"
        >
          + Add New Doctor
        </button>
      </div>

      {/* Doctor Form */}
      <div className="bg-white shadow rounded-2xl p-6 mb-10">
        <h2 className="text-xl font-semibold mb-5">
          {editingId ? "Edit Doctor" : "Add New Doctor"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name */}
            <div>
              <label className="label">
                <span className="label-text font-medium">
                  Doctor Name
                </span>
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Dr. John Doe"
                className="input input-bordered w-full"
                required
              />
            </div>

            {/* Specialty */}
            <div>
              <label className="label">
                <span className="label-text font-medium">
                  Specialty
                </span>
              </label>
              <input
                type="text"
                name="specialty"
                value={form.specialty}
                onChange={handleChange}
                placeholder="Cardiology"
                className="input input-bordered w-full"
                required
              />
            </div>

            {/* Degree */}
            <div>
              <label className="label">
                <span className="label-text font-medium">
                  Degree
                </span>
              </label>
              <input
                type="text"
                name="degree"
                value={form.degree}
                onChange={handleChange}
                placeholder="MBBS, MD"
                className="input input-bordered w-full"
              />
            </div>

            {/* Qualifications */}
            <div>
              <label className="label">
                <span className="label-text font-medium">
                  Qualifications
                </span>
              </label>
              <input
                type="text"
                name="qualifications"
                value={form.qualifications}
                onChange={handleChange}
                placeholder="MBBS, FCPS"
                className="input input-bordered w-full"
              />
            </div>

            {/* Experience */}
            <div>
              <label className="label">
                <span className="label-text font-medium">
                  Experience (years)
                </span>
              </label>
              <input
                type="number"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                min="0"
                className="input input-bordered w-full"
                required
              />
            </div>

            {/* Consultation Fee */}
            <div>
              <label className="label">
                <span className="label-text font-medium">
                  Consultation Fee (৳)
                </span>
              </label>
              <input
                type="number"
                name="fee"
                value={form.fee}
                onChange={handleChange}
                min="0"
                placeholder="1000"
                className="input input-bordered w-full"
                required
              />
            </div>

            {/* Location */}
            <div>
              <label className="label">
                <span className="label-text font-medium">
                  Location
                </span>
              </label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Dhaka"
                className="input input-bordered w-full"
              />
            </div>

            {/* Image URL */}
            <div>
              <label className="label">
                <span className="label-text font-medium">
                  Profile Image URL
                </span>
              </label>
              <input
                type="url"
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="https://example.com/doctor.jpg"
                className="input input-bordered w-full"
              />
            </div>

            {/* Slots */}
            <div className="md:col-span-2">
              <label className="label">
                <span className="label-text font-medium">
                  Appointment Slots
                </span>
              </label>
              <input
                type="text"
                name="slots"
                value={form.slots}
                onChange={handleChange}
                placeholder="09:00 AM, 11:00 AM, 02:00 PM"
                className="input input-bordered w-full"
              />
              <p className="text-xs text-gray-500 mt-1">
                Separate appointment times with commas.
              </p>
            </div>

            {/* About */}
            <div className="md:col-span-2">
              <label className="label">
                <span className="label-text font-medium">
                  About Doctor
                </span>
              </label>
              <textarea
                name="about"
                value={form.about}
                onChange={handleChange}
                placeholder="Write a short description about the doctor..."
                className="textarea textarea-bordered w-full"
                rows={4}
              />
            </div>

            {/* Availability */}
            <div className="md:col-span-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="available"
                  checked={form.available}
                  onChange={handleChange}
                  className="checkbox checkbox-success"
                />
                <span className="font-medium">
                  Doctor is currently available
                </span>
              </label>
            </div>
          </div>

          {/* Form Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              type="submit"
              disabled={saving}
              className="btn btn-primary rounded-lg"
            >
              {saving
                ? "Saving..."
                : editingId
                ? "Update Doctor"
                : "Add Doctor"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="btn btn-outline rounded-lg"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Search */}
      <div className="mb-5">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by doctor name, specialty, or location..."
          className="input input-bordered w-full"
        />
      </div>

      {/* Doctors Table */}
      <div className="bg-white shadow rounded-2xl overflow-hidden">
        <div className="p-5 border-b">
          <h2 className="text-xl font-semibold">
            Doctor List ({filteredDoctors.length})
          </h2>
        </div>

        {loading ? (
          <p className="p-6 text-center">Loading doctors...</p>
        ) : error ? (
          <p className="p-6 text-center text-red-500">{error}</p>
        ) : filteredDoctors.length === 0 ? (
          <p className="p-6 text-center">
            No doctors found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Specialty</th>
                  <th>Location</th>
                  <th>Fee</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDoctors.map((doctor) => (
                  <tr key={doctor._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="w-12 h-12 rounded-full">
                            <img
                              src={doctor.image || "https://placehold.co/100x100?text=Doctor"}
                              alt={doctor.name}
                            />
                          </div>
                        </div>
                        <div>
                          <p className="font-semibold">
                            {doctor.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {doctor.experience} years experience
                          </p>
                        </div>
                      </div>
                    </td>

                    <td>{doctor.specialty}</td>
                    <td>{doctor.location || "N/A"}</td>
                    <td>৳{doctor.fee}</td>

                    <td>
                      <span
                        className={`badge ${
                          doctor.available
                            ? "badge-success"
                            : "badge-error"
                        }`}
                      >
                        {doctor.available ? "Available" : "Unavailable"}
                      </span>
                    </td>

                    <td>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(doctor)}
                          className="btn btn-sm btn-warning rounded-lg"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(doctor)}
                          className="btn btn-sm btn-error rounded-lg"
                        >
                          Delete
                        </button>
                      </div>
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

export default ManageDoctors;
