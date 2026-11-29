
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

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Ahmed",
    specialty: "Cardiology",
    degree: "MBBS, MD (Cardiology)",
    experience: 12,
    fee: 1200,
    rating: 4.9,
    reviews: 128,
    location: "Dhaka",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85",
    about:
      "Dr. Sarah Ahmed is an experienced cardiologist dedicated to providing compassionate and personalized heart care. She focuses on helping patients understand their heart health and providing appropriate treatment.",
  },
  {
    id: 2,
    name: "Dr. Arif Rahman",
    specialty: "Neurology",
    degree: "MBBS, FCPS (Neurology)",
    experience: 10,
    fee: 1000,
    rating: 4.8,
    reviews: 96,
    location: "Dhaka",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85",
    about:
      "Dr. Arif Rahman provides neurological consultation and patient-focused care. He is committed to helping patients manage neurological conditions through careful assessment and treatment.",
  },
  {
    id: 3,
    name: "Dr. Nusrat Jahan",
    specialty: "Pediatrics",
    degree: "MBBS, DCH, FCPS",
    experience: 8,
    fee: 800,
    rating: 4.9,
    reviews: 154,
    location: "Barishal",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85",
    about:
      "Dr. Nusrat Jahan cares for infants, children, and young patients. Her approach focuses on making children and their families feel comfortable during consultations.",
  },
  {
    id: 4,
    name: "Dr. Mahmud Hasan",
    specialty: "Orthopedics",
    degree: "MBBS, MS (Orthopedics)",
    experience: 15,
    fee: 1500,
    rating: 4.7,
    reviews: 112,
    location: "Dhaka",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85",
    about:
      "Dr. Mahmud Hasan specializes in orthopedic consultation focused on bones, joints, and mobility. He helps patients understand their orthopedic concerns and available treatment options.",
  },
  {
    id: 5,
    name: "Dr. Farzana Islam",
    specialty: "Dermatology",
    degree: "MBBS, FCPS (Dermatology)",
    experience: 7,
    fee: 900,
    rating: 4.8,
    reviews: 87,
    location: "Chattogram",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85",
    about:
      "Dr. Farzana Islam provides consultations for skin-related concerns. She emphasizes personalized care and helping patients understand their skin health.",
  },
  {
    id: 6,
    name: "Dr. Tanvir Hossain",
    specialty: "Medicine",
    degree: "MBBS, FCPS (Medicine)",
    experience: 11,
    fee: 1000,
    rating: 4.6,
    reviews: 103,
    location: "Dhaka",
    image:
      "https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=700&q=85",
    about:
      "Dr. Tanvir Hossain provides general medical consultations and assessment for common health concerns, with a focus on patient communication and care.",
  },
];

const appointmentSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:30 AM",
  "02:00 PM",
  "04:00 PM",
  "06:00 PM",
];

export default function DoctorProfile() {
  const { id } = useParams();

  const doctor = doctors.find((item) => item.id === Number(id));

  if (!doctor) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-slate-50 px-5 text-center">
        <Stethoscope size={50} className="text-blue-400" />

        <h1 className="mt-5 text-2xl font-bold text-slate-800">
          Doctor not found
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
                  src={doctor.image}
                  alt={doctor.name}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85";
                  }}
                  className="h-36 w-36 rounded-2xl border-4 border-white bg-blue-50 object-cover object-top shadow-md"
                />

                <div className="pb-2">
                  <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                    <ShieldCheck size={15} />
                    Demo Doctor Profile
                  </div>

                  <h1 className="mt-3 text-3xl font-bold text-slate-900">
                    {doctor.name}
                  </h1>

                  <p className="mt-2 font-medium text-blue-600">
                    {doctor.specialty}
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={16} />
                    {doctor.location}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-blue-50 p-5 sm:min-w-52">
                <p className="text-sm text-slate-500">Consultation Fee</p>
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
              {doctor.rating}/5
            </p>
            <p className="mt-1 text-sm text-slate-500">Patient rating</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Clock size={20} className="text-blue-500" />
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {doctor.experience} years
            </p>
            <p className="mt-1 text-sm text-slate-500">Experience</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Stethoscope size={20} className="text-emerald-500" />
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {doctor.reviews}
            </p>
            <p className="mt-1 text-sm text-slate-500">Patient reviews</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <MapPin size={20} className="text-violet-500" />
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {doctor.location}
            </p>
            <p className="mt-1 text-sm text-slate-500">Location</p>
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

            <p className="mt-4 leading-8 text-slate-600">{doctor.about}</p>

            <div className="mt-6 flex items-start gap-4 rounded-xl bg-slate-50 p-4">
              <GraduationCap className="mt-1 text-blue-500" size={22} />

              <div>
                <h3 className="font-semibold text-slate-800">
                  Qualifications
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {doctor.degree}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-4 rounded-xl bg-slate-50 p-4">
              <Stethoscope className="mt-1 text-blue-500" size={22} />

              <div>
                <h3 className="font-semibold text-slate-800">Specialty</h3>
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
              Demo availability. Actual appointment scheduling will be connected
              later.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {appointmentSlots.map((slot) => (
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
                <span className="text-sm text-slate-500">Specialty</span>

                <span className="text-sm font-medium text-slate-800">
                  {doctor.specialty}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-sm text-slate-500">Location</span>

                <span className="text-sm font-medium text-slate-800">
                  {doctor.location}
                </span>
              </div>
            </div>

            
<Link
  to={`/book-appointment?doctorId=${doctor.id}`}
  className="mt-6 block w-full rounded-xl bg-blue-600 px-5 py-3.5 text-center font-semibold text-white transition hover:bg-blue-700"
>
  Book Appointment
</Link>


            <p className="mt-4 text-center text-xs leading-5 text-slate-400">
              Appointment booking is currently in demo mode.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}
