
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  MapPin,
  Clock,
  CalendarDays,
  GraduationCap,
  Stethoscope,
  ShieldCheck,
} from "lucide-react";

const appointmentSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:30 AM",
  "02:00 PM",
  "04:00 PM",
  "06:00 PM",
];

const fallbackImage =
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85";

export default function DoctorProfile() {
  const { id } = useParams();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch doctor details from MongoDB
  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true);
        setError("");
        setDoctor(null);

        const response = await fetch(
          `http://localhost:5001/api/doctors/${id}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Doctor not found.");
        }

        setDoctor(data.doctor || data);
      } catch (err) {
        setError(err.message || "Failed to load doctor profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <p className="py-20 text-center text-slate-500">
        Loading doctor profile...
      </p>
    );
  }

  // Doctor not found or API error
  if (error || !doctor) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-slate-50 px-5 text-center">
        <Stethoscope size={50} className="text-blue-400" />

        <h1 className="mt-5 text-2xl font-bold text-slate-800">
          {error || "Doctor not found"}
        </h1>

        <p className="mt-2 text-slate-500">
          We couldn't find the doctor profile you are looking for.
        </p>

        <Link
          to="/doctors"
          className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Back to Doctors
        </Link>
      </div>
    );
  }

  const doctorId = doctor.legacyId ?? doctor._id;
  const slots = doctor.slots?.length ? doctor.slots : appointmentSlots;

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Back Navigation */}
      <div className="mx-auto max-w-7xl px-5 pt-8 lg:px-8">
        <Link
          to="/doctors"
          className="inline-flex items-center gap-2 font-medium text-slate-600 transition hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Doctors
        </Link>
      </div>

      {/* Profile Header */}
      <section className="mx-auto mt-6 max-w-7xl px-5 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="h-40 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 sm:h-52" />

          <div className="px-6 pb-8 sm:px-10">
            <div className="-mt-20 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
                <img
                  src={doctor.image || fallbackImage}
                  alt={doctor.name}
                  onError={(e) => {
                    e.currentTarget.src = fallbackImage;
                  }}
                  className="h-36 w-36 rounded-2xl border-4 border-white bg-blue-50 object-cover object-top shadow-md"
                />

                <div className="pb-2">
                  <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                    <ShieldCheck size={15} />
                    {doctor.available ? "Available Doctor" : "Currently Unavailable"}
                  </div>

                  <h1 className="mt-3 text-3xl font-bold text-slate-900">
                    {doctor.name}
                  </h1>

                  <p className="mt-2 font-medium text-blue-600">
                    {doctor.specialty}
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={16} />
                    {doctor.location || "Location not specified"}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-blue-50 p-5 sm:min-w-52">
                <p className="text-sm text-slate-500">
                  Consultation Fee
                </p>
                <p className="mt-1 text-3xl font-bold text-slate-900">
                  ৳{doctor.fee}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Per consultation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="mx-auto mt-8 max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Star size={20} className="text-amber-500" fill="currentColor" />
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {doctor.rating ?? 0}/5
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Patient rating
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Clock size={20} className="text-blue-500" />
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {doctor.experience ?? 0} years
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Experience
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Stethoscope size={20} className="text-emerald-500" />
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {doctor.reviews ?? 0}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Patient reviews
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <MapPin size={20} className="text-violet-500" />
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {doctor.location || "Not specified"}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Location
            </p>
          </div>
        </div>
      </section>

      {/* About and Appointment */}
      <section className="mx-auto mt-8 grid max-w-7xl gap-8 px-5 lg:grid-cols-3 lg:px-8">
        {/* About Doctor */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">
              About the Doctor
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              {doctor.about || "No information available."}
            </p>

            <div className="mt-6 flex items-start gap-4 rounded-xl bg-slate-50 p-4">
              <GraduationCap className="mt-1 text-blue-500" size={22} />

              <div>
                <h3 className="font-semibold text-slate-800">
                  Qualifications
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {doctor.qualifications || doctor.degree || "Not specified"}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-4 rounded-xl bg-slate-50 p-4">
              <Stethoscope className="mt-1 text-blue-500" size={22} />

              <div>
                <h3 className="font-semibold text-slate-800">
                  Specialty
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {doctor.specialty}
                </p>
              </div>
            </div>
          </div>

          {/* Appointment Slots */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <CalendarDays className="text-blue-600" size={24} />

              <h2 className="text-xl font-bold text-slate-900">
                Available Appointment Times
              </h2>
            </div>

            <p className="mt-3 text-sm text-slate-500">
              Available time slots for this doctor.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {slots.map((slot) => (
                <div
                  key={slot}
                  className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-center text-sm font-medium text-blue-700"
                >
                  {slot}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Panel */}
        <aside>
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">
              Book a Consultation
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Schedule a visit with {doctor.name}.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-sm text-slate-500">
                  Consultation fee
                </span>

                <span className="font-bold text-slate-900">
                  ৳{doctor.fee}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-sm text-slate-500">
                  Specialty
                </span>

                <span className="text-sm font-medium text-slate-800">
                  {doctor.specialty}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-sm text-slate-500">
                  Location
                </span>

                <span className="text-sm font-medium text-slate-800">
                  {doctor.location || "Not specified"}
                </span>
              </div>
            </div>

            <Link
              to={`/book-appointment?doctorId=${doctorId}`}
              className={`mt-6 block w-full rounded-xl px-5 py-3.5 text-center font-semibold text-white transition ${
                doctor.available
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "pointer-events-none bg-gray-400"
              }`}
            >
              {doctor.available ? "Book Appointment" : "Currently Unavailable"}
            </Link>

            <p className="mt-4 text-center text-xs leading-5 text-slate-400">
              Appointment booking is subject to availability.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}
