 

import { FileQuestionIcon } from "lucide-react";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "Do you provide free on-site estimates?",
    a: "Yes — we offer free, no-obligation estimates for most residential and commercial projects.",
  },
  {
    q: "Are your teams insured and bonded?",
    a: "All our teams are insured and bonded for your peace of mind.",
  },
  {
    q: "Can you work within condo / HDB restrictions?",
    a: "Yes. We are familiar with common building rules and will coordinate to minimise disruption.",
  },
  {
    q: "What payment options do you accept?",
    a: "We accept bank transfers and major payment methods; flexible plans are available for larger works.",
  },
];

const AboutFAQ = () => {
  return (
    <motion.div
      className="py-20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h3>
          <p className="mt-2 text-slate-600">
            Quick answers to common enquiries
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {faqs.map((f, i) => (
            <details
              key={i}
              className="group rounded-lg border border-slate-100 bg-white p-4 transition-shadow hover:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center gap-3 font-medium text-slate-900">
                <FileQuestionIcon className="h-5 w-5 text-blue-600" />
                {f.q}
              </summary>
              <div className="mt-3 text-slate-600">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default AboutFAQ;
