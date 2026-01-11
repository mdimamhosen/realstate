 

import { useState, useRef  } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
 
 
import { motion } from 'framer-motion';
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/", isBlue: true },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const services = [
  { name: "HDB Painting Services", href: "/hdb-painting" },
  { name: "Condo Painting Services", href: "/condo-painting" },
  { name: "Lime Wash Painting", href: "/lime-wash-painting" },
  { name: "Landed Property Painting", href: "/landed-painting" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const location = useLocation();
  const pathname = location.pathname;

  const toggleMobileMenu = () => {
    setIsOpen(!isOpen);
   
    if (isOpen) setIsServicesOpen(false);
  }

  // Toggle Services dropdown state
  const toggleServices = () => setIsServicesOpen(!isServicesOpen);
  
  // WhatsApp link using the number from the original component
  const whatsappUrl = "https://wa.me/6583045731";

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="  z-50 bg-white shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo Area */}
          <div className="shrink-0">
            <Link to="/" className="flex items-center">
              <img 
                src="https://i.postimg.cc/9QdVrFrX/logo.png" 
                alt="ARS Chan Men Construction PTE. LTD." 
                className="h-12 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                // FIX: Removed unnecessary JSX comment delimiters from around the element
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                      isActive 
                        ? 'text-[#1c398e] bg-[#1c398e]/10 rounded-md' 
                        : link.isBlue ? 'text-blue-600' : 'text-slate-900 hover:text-blue-600'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              {/* Services Dropdown (Desktop) */}
              <div
                className="relative"
                onMouseEnter={() => {
                  if (closeTimeoutRef.current) {
                    clearTimeout(closeTimeoutRef.current);
                    closeTimeoutRef.current = null;
                  }
                  setIsServicesOpen(true);
                }}
                onMouseLeave={() => {
                  // Small delay so users can move cursor into the dropdown without it closing immediately
                  closeTimeoutRef.current = window.setTimeout(() => {
                    setIsServicesOpen(false);
                    closeTimeoutRef.current = null;
                  }, 180);
                }}
              >
                <button
                  onClick={toggleServices}
                  className={`flex items-center px-3 py-2 text-sm font-medium focus:outline-none transition-colors duration-150 ${
                    services.some(service => pathname === service.href) 
                      ? 'text-[#1c398e] bg-[#1c398e]/10 rounded-md' 
                      : 'text-slate-900 hover:text-blue-600'
                  }`}
                >
                  Services
                  <ChevronDown className={`ml-1 h-3 w-3 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : 'rotate-0'}`} />
                </button>

                {isServicesOpen && (
                  <div className="absolute left-0 mt-2 w-48 rounded-lg shadow-xl bg-white ring-1 ring-slate-900 ring-opacity-5 focus:outline-none z-50">
                    <div className="py-1">
                      {services.map((service) => (
                        <Link
                          key={service.name}
                          to={service.href}
                          className="block px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                          onClick={() => setIsServicesOpen(false)}
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Desktop WhatsApp Button (external link) */}
          <div className="hidden md:block">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#162a6b] transition duration-150 ease-in-out"
            >
              <Phone className="mr-2 h-4 w-4" />
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 pt-2 pb-3">
          <div className="space-y-1 px-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              // FIX: Removed unnecessary JSX comment delimiters from around the element
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`block rounded-md px-3 py-2 text-base font-medium ${
                    isActive 
                      ? 'text-[#1c398e] bg-[#1c398e]/10' 
                      : link.isBlue ? 'text-blue-600 bg-blue-50' : 'text-slate-700 hover:bg-slate-50 hover:text-blue-600'
                  }`}
                  onClick={toggleMobileMenu}
                >
                  {link.name}
                </a>
              );
            })}

            {/* Mobile Services Dropdown */}
            <div className="pt-2">
              <button
                onClick={toggleServices}
                className={`flex items-center w-full rounded-md px-3 py-2 text-left text-base font-medium focus:outline-none transition-colors duration-150 ${
                  services.some(service => pathname === service.href) 
                    ? 'text-[#1c398e] bg-[#1c398e]/10' 
                    : 'text-slate-700 hover:bg-slate-50 hover:text-blue-600'
                }`}
              >
                Services
                <ChevronDown className={`ml-auto h-4 w-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : 'rotate-0'}`} />
              </button>
              {isServicesOpen && (
                <div className="pl-6 pr-3 pt-1 space-y-1">
                  {services.map((service) => (
                    // FIX: Removed unnecessary JSX comment delimiters from around the element
                    <a
                      key={service.name}
                      href={service.href}
                      className="block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 hover:text-blue-600"
                      onClick={() => { setIsServicesOpen(false); toggleMobileMenu(); }} // Close dropdown and mobile menu
                    >
                      {service.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
            
            {/* Mobile WhatsApp Button (external link) */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 mx-2 block w-auto rounded-lg bg-green-600 px-5 py-3 text-center text-lg font-semibold text-white hover:bg-green-700"
              onClick={toggleMobileMenu}
            >
              <Phone className="inline h-5 w-5 mr-2" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;