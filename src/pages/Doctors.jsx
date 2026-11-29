
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  Star,
  MapPin,
  Clock,
  Stethoscope,
} from "lucide-react";

// These image URLs are already used by images that loaded successfully.
// Broken images use a working image as a fallback.
const fallbackImage =
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80";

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
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80",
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
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80",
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
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80",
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
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80",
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
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80",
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
      "https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=500&q=80",
  },
];

const specialtyOptions = [
  "All Specialties",
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Orthopedics",
  "Dermatology",
  "Medicine",
];

// Doctor image with automatic fallback
function DoctorImage({ doctor }) {
  const [imageSrc, setImageSrc] = useState(doctor.image);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  return (
    <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-50">
      {!fallbackFailed ? (
        <img
          src={imageSrc}
          alt={doctor.name}
          className="h-full w-full object-cover object-top"
          onError={() => {
            if (imageSrc !== fallbackImage) {
              setImageSrc(fallbackImage);
            } else {
              setFallbackFailed(true);
            }
          }}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center text-blue-400">
          <Stethoscope size={56} />
          <p className="mt-3 text-sm font-medium">{doctor.name}</p>
        </div>
      )}

      <span className="absolute left-4 top-4 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
        Available
      </span>
    </div>
  );
}

export default function Doctors() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialSearch = searchParams.get("search") || "";
  const initialSpecialty = searchParams.get("specialty") || "";

  const [searchText, setSearchText] = useState(initialSearch);
  const [specialty, setSpecialty] = useState(initialSpecialty);
  const [sortBy, setSortBy] = useState("default");

  const filteredDoctors = doctors
    .filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(searchText.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(searchText.toLowerCase());

      const matchesSpecialty =
        specialty === "" || doctor.specialty === specialty;

      return matchesSearch && matchesSpecialty;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "experience") return b.experience - a.experience;
      if (sortBy === "fee-low") return a.fee - b.fee;
      if (sortBy === "fee-high") return b.fee - a.fee;
      return 0;
    });

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (searchText.trim()) {
      params.set("search", searchText.trim());
    }

    if (specialty) {
      params.set("specialty", specialty);
    }

    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchText("");
    setSpecialty("");
    setSortBy("default");
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-600">
            <Stethoscope size={16} />
            Trusted Healthcare Professionals
          </div>

          <h1 className="mt-5 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            Find the Right <span className="text-blue-600">Doctor</span>
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-slate-600">
            Browse experienced doctors, compare specialties, and find the right
            healthcare professional for your needs.
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <form
          onSubmit={handleSearch}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="grid gap-4 md:grid-cols-3">
            {/* Search */}
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
              <Search size={20} className="text-blue-500" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Doctor name or specialty"
                className="w-full outline-none"
              />
            </div>

            {/* Specialty */}
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
              <Stethoscope size={20} className="text-blue-500" />
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full bg-transparent outline-none"
              >
                {specialtyOptions.map((option) => (
                  <option
                    key={option}
                    value={option === "All Specialties" ? "" : option}
                  >
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <Search size={18} />
              Search Doctors
            </button>
          </div>
        </form>

        {/* Results and Sorting */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Available Doctors
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {filteredDoctors.length} doctors found
            </p>
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-slate-500" />
            <span className="text-sm text-slate-600">Sort by:</span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option value="default">Default</option>
              <option value="rating">Highest Rated</option>
              <option value="experience">Most Experienced</option>
              <option value="fee-low">Fee: Low to High</option>
              <option value="fee-high">Fee: High to Low</option>
            </select>
          </div>
        </div>

        {/* Doctor Cards */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Doctor Image */}
              <DoctorImage doctor={doctor} />

              {/* Doctor Information */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">
                      {doctor.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-blue-600">
                      {doctor.specialty}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-sm font-semibold text-amber-600">
                    <Star size={15} fill="currentColor" />
                    {doctor.rating}
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-500">{doctor.degree}</p>

                <div className="mt-4 space-y-2 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-blue-500" />
                    {doctor.experience} years experience
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-blue-500" />
                    {doctor.location}
                  </div>

                  <div className="flex items-center gap-2">
                    <Star size={16} className="text-amber-500" />
                    {doctor.reviews} patient reviews
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-xs text-slate-500">Consultation Fee</p>
                    <p className="text-xl font-bold text-slate-800">
                      ৳{doctor.fee}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredDoctors.length === 0 && (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-500">
              <Search size={28} />
            </div>

            <h3 className="mt-4 text-xl font-bold text-slate-800">
              No doctors found
            </h3>

            <p className="mt-2 text-slate-500">
              Try another doctor name or specialty.
            </p>

            <button
              onClick={clearFilters}
              className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
