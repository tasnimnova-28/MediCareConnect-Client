import { Link } from "react-router-dom";
import {
  ArrowRight,
  Search,
  Heart,
  ShieldCheck,
  Clock,
  CalendarCheck,
  Stethoscope,
  Activity,
  Brain,
  Baby,
  Eye,
  Bone,
  HeartPulse,
  Star,
  Menu,
} from "lucide-react";

const specialties = [
  { name: "Cardiology", icon: HeartPulse, color: "bg-rose-50 text-rose-500" },
  { name: "Neurology", icon: Brain, color: "bg-violet-50 text-violet-500" },
  { name: "Pediatrics", icon: Baby, color: "bg-sky-50 text-sky-500" },
  { name: "Ophthalmology", icon: Eye, color: "bg-amber-50 text-amber-500" },
  { name: "Orthopedics", icon: Bone, color: "bg-emerald-50 text-emerald-500" },
  { name: "General Medicine", icon: Stethoscope, color: "bg-indigo-50 text-indigo-500" },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Doctors",
    description: "Connect with verified healthcare professionals you can trust.",
  },
  {
    icon: CalendarCheck,
    title: "Easy Appointments",
    description: "Book your consultation in just a few clicks.",
  },
  {
    icon: Clock,
    title: "Save Your Time",
    description: "Skip the hassle and manage appointments from anywhere.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Heart size={22} fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              MediCare<span className="text-blue-600">Connect</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link to="/" className="font-medium text-blue-600">Home</Link>
            <Link to="/doctors" className="text-slate-600 transition hover:text-blue-600">Find Doctors</Link>
            <Link to="/about" className="text-slate-600 transition hover:text-blue-600">About</Link>
            <Link to="/contact" className="text-slate-600 transition hover:text-blue-600">Contact</Link>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link to="/login" className="rounded-xl px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-100">
              Login
            </Link>
            <Link to="/register" className="rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-blue-700">
              Get Started
            </Link>
          </div>

          <button className="btn btn-ghost btn-circle md:hidden" aria-label="Open menu">
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2 lg:px-8">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-700 shadow-sm">
              <Heart size={15} fill="currentColor" />
              Your health, our priority
            </div>

            <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Healthcare made
              <span className="block text-blue-600"> simple & accessible.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
              Find the right doctor, book appointments effortlessly, and take
              control of your health journey—all in one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/doctors"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Find a Doctor <ArrowRight size={18} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Learn More
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <div className="flex -space-x-3">
                {["👩🏻‍⚕️", "👨🏽‍⚕️", "👩🏽‍⚕️", "👨🏻‍⚕️"].map((emoji, index) => (
                  <div
                    key={index}
                    className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-blue-100 text-xl shadow-sm"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={15} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  Trusted care for your family
                </p>
              </div>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-cyan-200/50 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-blue-200/60 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border-8 border-white bg-blue-100 shadow-2xl shadow-blue-100">
              <img
src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85"                alt="Healthcare professional"
                className="h-[420px] w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/30 via-transparent to-transparent" />
            </div>

            <div className="absolute -left-6 bottom-10 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                  <CalendarCheck size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Easy Booking</p>
                  <p className="text-xs text-slate-500">Your appointment, simplified</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 top-10 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-amber-500">
                  <Star size={18} fill="currentColor" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">4.9/5</p>
                  <p className="text-xs text-slate-500">Patient satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search box */}
        <div className="mx-auto max-w-5xl px-5 pb-16">
          <div className="grid gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-blue-100/60 md:grid-cols-[1fr_1fr_auto] md:items-center md:p-5">
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
              <Search size={20} className="text-blue-500" />
              <input
                type="text"
                placeholder="Doctor name or specialty"
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
              <Activity size={20} className="text-blue-500" />
              <select className="w-full bg-transparent text-sm text-slate-600 outline-none">
                <option value="">All specialties</option>
                {specialties.map((specialty) => (
                  <option key={specialty.name} value={specialty.name}>
                    {specialty.name}
                  </option>
                ))}
              </select>
            </div>
            <Link
              to="/doctors"
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Search Doctors <Search size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
            Explore specialties
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Care for every part of you
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Browse medical specialties and find the care that fits your needs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {specialties.map(({ name, icon: Icon, color }) => (
            <Link
              to="/doctors"
              key={name}
              className="group rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${color} transition group-hover:scale-105`}>
                <Icon size={25} />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-slate-700">{name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
                Why MediCare Connect
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Healthcare that puts you first
              </h2>
              <p className="mt-5 max-w-lg leading-7 text-slate-600">
                We make finding quality healthcare easier, so you can focus on
                what matters most—feeling better.
              </p>

              <div className="mt-8 space-y-6">
                {features.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                      <Icon size={23} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-500 p-8 text-white shadow-xl shadow-blue-200 sm:p-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
                <Heart size={32} fill="currentColor" />
              </div>
              <h3 className="mt-6 text-3xl font-bold">Your wellbeing matters.</h3>
              <p className="mt-4 leading-7 text-blue-50">
                From finding a specialist to managing your appointments, we're here
                to make your healthcare journey smoother and more convenient.
              </p>
              <Link
                to="/doctors"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Find your doctor <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Heart size={19} fill="currentColor" />
            </div>
            <span className="font-bold text-slate-900">
              MediCare<span className="text-blue-600">Connect</span>
            </span>
          </Link>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} MediCare Connect. All rights reserved.
          </p>
          <div className="flex gap-5 text-sm text-slate-500">
            <Link to="/about" className="hover:text-blue-600">About</Link>
            <Link to="/contact" className="hover:text-blue-600">Contact</Link>
            <Link to="/login" className="hover:text-blue-600">Login</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}