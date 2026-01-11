import React from "react";
import { ShieldCheck, UserCheck, Home } from "lucide-react";
import { motion } from "framer-motion";

// NOTE: The promise descriptions and titles exactly match the image now.
const promises = [
  {
    number: "01",
    title: "No Compromise On Quality, Whatsoever!",
    description:
      "We only buy Nippon and Dulux paints with anti-mould additives and low-VOC formulas. We don't work with cheap alternatives or watered-down coats that fade in six months. Weather-resistant finishes come with every job, and your walls get 5-10 years of protection (instead of just coverage)",
    icon: ShieldCheck, // Icon is not visible in final output, but kept for structure
  },
  {
    number: "02",
    title: "You'll Get People Who Know What They're Doing",
    description:
      "Old HDB blocks develop hairline cracks, concrete spalling, and moisture ruins paint within months if you skip proper prep. That's why we've hired painters with at least 5+ years of experience handling buildings with real damage. They know where to scrape, seal, and which primers stop problems from returning.",
    icon: UserCheck,
  },
  {
    number: "03",
    title: 'Giving It Back To You As "Ready-To-Live"',
    description:
      "We cover floors, mask electrical outlets, and remove dust sheets at day's end. Furniture gets wrapped, low-VOC formulas dry without that choking smell, and your home doesn't become a construction zone. We arrive on time, work quietly, and hand over rooms you can use immediately.",
    icon: Home,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

const Promises: React.FC = () => {
  const titleColor = "text-[#1A4B9F]"; // Main blue color used for the headings

  return (
    // Set background to pure white
    <section id="promises" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* --- Title Block --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Title: Dark text, font-extrabold */}
          <h2 className={`text-3xl font-extrabold text-slate-900 sm:text-4xl`}>
            The Promises We Make
          </h2>
          {/* Subtitle: Blue text, font-bold, slightly larger */}
          <p className={`mt-1 text-3xl font-bold ${titleColor}`}>
            And Always Keep
          </p>
        </motion.div>

        {/* --- Promises Cards Container --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid gap-6 md:grid-cols-3"
        >
          {promises.map((promise, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              // Subtle hover effect
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              // Card styling matching the image: White background, rounded, shadow
              className="flex flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-lg transition-shadow hover:shadow-xl md:p-8"
            >
              {/* --- Promise Number Badge (Flat Green) --- */}
              <div
                className={`mb-4 w-fit rounded-full px-3 py-1 text-xs font-semibold text-white bg-[#1c398e]`}
              >
                Promise {promise.number}
              </div>

              {/* --- Promise Title --- */}
              <h3 className="mb-4 text-xl leading-snug font-extrabold text-slate-900">
                {promise.title}
              </h3>

              {/* --- Promise Description --- */}
              <p className="text-sm leading-relaxed text-slate-600">
                {promise.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Promises;
