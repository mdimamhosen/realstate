 

import { motion } from "framer-motion";

const ContactInfo = () => {
  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h4 className="text-lg font-bold text-slate-900">Saves Your Time</h4>
        <p className="mt-2 text-slate-600">
          Enhancing efficiency with expert solutions, ensuring seamless
          execution and high-quality results for your projects.
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h4 className="text-lg font-bold text-slate-900">
          Call Us! We&apos;re The Dust Busters!
        </h4>
        <p className="mt-2 text-slate-600">
          Call{" "}
          <a href="tel:+6583045731" className="text-blue-600">
            +65 8655 5729
          </a>
        </p>
        <p className="mt-2 text-slate-600">
          WhatsApp:{" "}
          <a href="https://wa.me/6586555729" className="text-blue-600">
            +65 8655 5729
          </a>
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h4 className="text-lg font-bold text-slate-900">Address</h4>
        <p className="mt-2 text-slate-600">
          51 EWE BOON ROAD #02-09
          <br />
          CHATEAU LE FAME
          <br />
          SINGAPORE, 259345
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h4 className="text-lg font-bold text-slate-900">Mail Us</h4>
        <p className="mt-2 text-slate-600">
          <a href="mailto:info@arcontractor.com.sg" className="text-blue-600">
            Info@Arcontractor.com.sg
          </a>
        </p>
      </div>
    </motion.div>
  );
};

export default ContactInfo;
