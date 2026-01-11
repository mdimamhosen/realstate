

import React from "react";
 
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// NOTE: The lucide-react icons are removed as the image does not use them for the contact details,
// nor does it use them for the social links (it uses plain logo icons).

const Footer: React.FC = () => {
  // Primary text color for footer (brand color on white background)
  const primaryBlue = "text-[#1c398e]";

  return (
    // Footer uses white background with brand-colored text
    <footer id="contact" className="bg-white text-[#1c398e]">
      {/* Main content container */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          // Responsive grid: 2 columns on mobile, 3 columns on larger screens
          className="grid gap-6 sm:gap-8 md:gap-10 grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr]"
        >
          {/* 1. Logo, Address & Social Icons Column - spans 2 columns on mobile */}
          <div className="col-span-2 md:col-span-1 text-center md:text-left">
            {/* Logo Placeholder */}
            <div className="mb-6">
              {/* Replace with your actual Next.js Image component */}
              <img
           src="https://i.postimg.cc/9QdVrFrX/logo.png" 
                alt="Chan Men Construction PTE. LTD. Logo"
                className="h-10 w-auto mx-auto"
              />
            </div>

            {/* Address Title */}
            <h3 className={`text-lg font-semibold ${primaryBlue} mb-4`}>
              Address
            </h3>

            {/* Address Text */}
            <address className="mb-4 md:mb-6 space-y-1 text-sm text-[#1c398e] not-italic">
              51 EWE BOON ROAD #02-09
              <br />
              CHATEAU LE FAME
              <br />
              SINGAPORE, 259345
            </address>

            {/* Social Icons (using placeholders for Facebook and Instagram) */}
            <div className="flex justify-center space-x-4 mt-4">
              <a
                href="#"
                aria-label="Facebook"
                className="text-[#1c398e] hover:text-[#162f6f] transition-colors"
              >
                {/* Replace with your actual icon component (e.g., FaFacebook) */}
                <svg
                  className="h-5 w-5 sm:h-6 sm:w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 .2-3h.4V4h-3.4C10.7 4 10 5.3 10 7.2v2.3H7v4h3v8h4v-8z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-[#1c398e] hover:text-[#162f6f] transition-colors"
              >
                {/* Replace with your actual icon component (e.g., FaInstagram) */}
                <svg
                  className="h-5 w-5 sm:h-6 sm:w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2c-3.1 0-3.5 0-4.7.1-1.2.1-2 .5-2.7 1.2S3.1 5.9 3 7.1C3 8.3 3 8.7 3 12s0 3.7.1 4.7c.1 1.2.5 2 1.2 2.7s1.5 1.1 2.7 1.2c1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.2-.1 2-.5 2.7-1.2s1.1-1.5 1.2-2.7c.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.2-.5-2-1.2-2.7S18.3 3.1 17.1 3c-1.2-.1-1.6-.1-4.7-.1zm-1.8 13.5c-2.6 0-4.7-2.1-4.7-4.7s2.1-4.7 4.7-4.7 4.7 2.1 4.7 4.7-2.1 4.7-4.7 4.7zm4.2-7.5h.1v.1h-.1v-.1zm-4.2 6c1.8 0 3.3-1.5 3.3-3.3s-1.5-3.3-3.3-3.3-3.3 1.5-3.3 3.3 1.5 3.3 3.3 3.3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* 2. Quick Links Column */}
          <div className="text-center">
            <h3 className={`text-lg font-semibold ${primaryBlue} mb-4`}>
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-[#162f6f] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#162f6f] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#162f6f] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#162f6f] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Get In Touch Column */}
          <div className="text-center">
            <h3 className={`text-lg font-semibold ${primaryBlue} mb-4`}>
              Get In Touch
            </h3>
            <ul className="space-y-2 text-sm text-[#1c398e]">
              {/* Phone Number */}
              <li className="font-semibold text-[#1c398e]">+65 8304 5731</li>

              {/* Business Hours Title */}
              <li className="mt-3 md:mt-4">
                <span className="block font-semibold text-[#1c398e]">
                  Business Hours:
                </span>
              </li>

              {/* Business Hours Details */}
              <li>8:00 AM – 6:00 PM</li>
              <li>7 Days a Week</li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* --- Copyright Bar --- */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="border-t border-[#1c398e]/10 pt-3 pb-3 sm:pt-4 sm:pb-4 text-center text-xs sm:text-sm text-[#1c398e]/90"
      >
        <p className="px-2">
          Copyright © {new Date().getFullYear()} Chan Men Construction PTE. LTD. |
          Designed & Developed by{" "}
          <span   className="text-[#1c398e]  font-bold hover:text-[#162f6f] transition-colors">
           ThemeBuilder
          </span>
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;
