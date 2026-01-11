
import { motion } from "framer-motion";

const steps = [
  {
    number: "Step 01",
    title: "Free Site Inspection",
    description:
      "We visit your property, photograph problem areas, and assess damage severity. You explain what's failing, and we identify what needs fixing beyond just painting. Our schedule fits your availability – evenings and weekends work.",
  },
  {
    number: "Step 02",
    title: "Itemized Quote",
    description:
      "You receive a breakdown listing rooms, wall repairs, ceiling work, coat numbers, paint brands and grades, anti-mould treatments, and timeline. We provide pricing transparently, upfront, so you'll know if we're including primer and what warranty covers.",
  },
  {
    number: "Step 03",
    title: "Surface Preparation",
    description:
      "Our crew scrapes loose paint, fills cracks, sands rough patches, cleans mould with treatment solutions, and applies primer where needed. Your furniture gets wrapped, and floors and fixtures get protected. We know proper prep takes time, but we don't skip it.",
  },
  {
    number: "Step 04",
    title: "Paint Application",
    description:
      "Multiple coats go on with drying time between layers, so we check for missed spots, drips, and uneven coverage before calling a wall finished. Low-VOC formulas mean minimal smell – quicker to become ready to live. Also, work happens room by room.",
  },
  {
    number: "Step 05",
    title: "Final Walkthrough",
    description:
      "We walk through together. You point out anything needing touch-ups, and we handle corrections immediately. Once you approve, we clean thoroughly, remove all protection materials, and hand over warranty documentation.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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
      ease: [0.4, 0, 0.2, 1] as const, // easeOut cubic-bezier
    },
  },
};

const Process = () => {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl font-extrabold text-blue-900 sm:text-4xl">
            How Do We Work?
          </h2>
        </motion.div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16"
        >
          <div className="flex flex-wrap justify-center gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className={`flex flex-col rounded-3xl bg-sky-50 p-8 shadow-sm transition-all hover:shadow-md ${
                  index >= 3
                    ? "w-full md:w-[calc(50%-1rem)]"
                    : "w-full max-w-md md:w-[calc(50%-2rem)] lg:w-[calc(33.333%-2rem)]"
                }`}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="mb-6 inline-flex self-start rounded-full bg-[#1c398e] px-4 py-1.5 text-sm font-bold text-white"
                >
                  {step.number}
                </motion.div>
                <h3 className="mb-4 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="text-base leading-relaxed text-slate-700">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
