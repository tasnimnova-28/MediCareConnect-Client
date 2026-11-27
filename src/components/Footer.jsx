import { Link } from "react-router-dom";
import { HeartPulse, Mail, MapPin, Phone, ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-neutral text-neutral-content mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-primary text-primary-content p-2 rounded-xl">
                <HeartPulse size={24} />
              </div>
              <span className="text-xl font-bold">
                MediCare <span className="text-primary">Connect</span>
              </span>
            </Link>

            <p className="text-neutral-content/70 leading-relaxed">
              Making healthcare accessible, convenient, and connected.
              Find trusted doctors and manage your healthcare journey with ease.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3 text-neutral-content/70">
              <li><Link to="/" className="hover:text-primary">Home</Link></li>
              <li><Link to="/doctors" className="hover:text-primary">Find Doctors</Link></li>
              <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-3 text-neutral-content/70">
              <li>Doctor Appointments</li>
              <li>Online Payments</li>
              <li>Medical Prescriptions</li>
              <li>Patient Management</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-4 text-neutral-content/70">
              <li className="flex gap-3 items-start">
                <Mail size={18} className="mt-1 text-primary" />
                <span>support@medicareconnect.com</span>
              </li>
              <li className="flex gap-3 items-start">
                <Phone size={18} className="mt-1 text-primary" />
                <span>+880 1700-000000</span>
              </li>
              <li className="flex gap-3 items-start">
                <MapPin size={18} className="mt-1 text-primary" />
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-5 text-primary font-medium hover:gap-3 transition-all"
            >
              Get in touch <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-neutral-content/20 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-neutral-content/60">
            © {new Date().getFullYear()} MediCare Connect. All rights reserved.
          </p>
          <p className="text-sm text-neutral-content/60">
            Designed for better healthcare experiences.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;