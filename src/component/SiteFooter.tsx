 
import { MapPin, Phone, Facebook, Instagram } from "lucide-react";
import { motion } from 'framer-motion';
import { Link } from "react-router-dom";

const SiteFooter = () => {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="py-12 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-3">
          <div className="space-y-6">
            <div className="flex flex-col items-start">
              <img 
                src="https://i.postimg.cc/9QdVrFrX/logo.png" 
                alt="CMC Chan Men Construction PTE. LTD." 
                className="h-16 w-auto mb-2"
              />
            </div>

            <div>
              <h4 className="text-lg font-bold text-blue-900">Address</h4>
              <p className="text-sm text-blue-900">
                51 EWE BOON ROAD #02-09
                <br />
                CHATEAU LE FAME
                <br />
                SINGAPORE, 259345
              </p>
            </div>

            <div className="flex items-center gap-4 pt-2 text-blue-900">
              <a href="#" aria-label="Facebook" className="hover:text-blue-600">
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-pink-600"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-bold text-blue-900">
              Quick Links
            </h4>
            <ul className="space-y-2 text-blue-900">
              <li>
                <Link to="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:underline">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:underline">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-bold text-blue-900">
              Get In Touch
            </h4>

            <div className="mb-3 flex items-center gap-3">
              <Phone className="h-5 w-5 text-blue-900" />
              <a
                href="tel:+6583045731"
                className="text-base font-semibold text-blue-900 hover:underline"
              >
                +65 830 45731
              </a>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-blue-900" />
              <div>
                <p className="text-sm text-blue-900">Business Hours</p>
                <p className="text-sm text-blue-900">8:00 AM — 6:00 PM</p>
                <p className="text-sm font-semibold text-blue-900">
                  7 Days a Week
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-gray-100   pt-4 text-center text-sm text-blue-900">
        <div className="mx-auto max-w-7xl px-4">
          <p>Copyright © {new Date().getFullYear()} Chan Men Construction PTE. LTD.</p>
          <p className="mt-1">
            Designed & Developed by{" "}
            <span
            
              
          
              className="font-bold hover:text-blue-600 transition-colors"
            >
              Mehedi
            </span>
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default SiteFooter;
