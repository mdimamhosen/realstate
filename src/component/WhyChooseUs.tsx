import React from "react";
import {
  Award,
  Star,
  TrendingUp,
} from "lucide-react";
import { motion } from "framer-motion";

// Use more visually appropriate icons/names to match the image's visual theme (Star/Award, Certificate/Award, Chart/Pricing)
const features = [
  {
    name: "Experienced Team",
    // NOTE: The image uses a graphic that looks like a yellow badge/star
    icon: Star,
    iconColor: "text-yellow-500",
    bgColor: "bg-yellow-50",
  },
  {
    name: "Quality Work",
    // NOTE: The image uses a graphic that looks like a red certificate/ribbon
    icon: Award,
    iconColor: "text-red-500",
    bgColor: "bg-red-50",
  },
  {
    name: "Affordable Pricing",
    // NOTE: The image uses a graphic that looks like a chart/graph
    icon: TrendingUp,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-50",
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

const WhyChooseUs: React.FC = () => {
  // Custom light background color that matches the image's faint blue hue
  const componentBackgroundColor = "bg-[#f0f8ff]";
  const titleColor = "text-[#1A4B9F]"; // Blue color from the image

  return (
    <section className={`${componentBackgroundColor} py-16 md:py-24`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Title and Main Description Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Title matching the blue color from the image */}
          <h2 className={`text-2xl font-bold md:text-3xl ${titleColor} mb-8`}>
            Why Choose Chan Men Construction PTE. LTD.?
          </h2>
          {/* Main text block matching the text from the image */}
          <p className="mt-4 text-base leading-relaxed text-gray-700">
            Our experienced team delivers reliable, on-time service across
            aircon, electrical, painting, and more—all with transparent pricing
            and quality workmanship. As a trusted all-in-one contractor in
            Singapore, we handle everything from repairs to renovations with
            care, professionalism, and strong aftercare. Most of our clients
            come through referrals—and we’re proud of that.
          </p>
        </motion.div>

        {/* --- Feature Cards Container --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid gap-8 md:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.name}
              variants={itemVariants}
              // Adjust whileHover for a cleaner lift on the light card
              whileHover={{
                y: -5,
                boxShadow:
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
              }}
              className="rounded-xl border border-gray-100 bg-white p-6 text-center shadow-md" // Light card styling
            >
              {/* Icon Container: Simulating the colorful graphic on a white circle/square */}
              <div
                className={`mx-auto flex h-20 w-20 items-center justify-center rounded-xl border border-gray-100 bg-white p-3 shadow-sm`}
                // Adding a border/shadow to separate the icon container from the white card background
              >
                {/* The icon itself, colored to match the image's graphics */}
                <feature.icon className={`h-10 w-10 ${feature.iconColor}`} />
              </div>

              {/* Feature Name */}
              <h3 className="mt-4 text-lg font-semibold text-gray-800">
                {feature.name}
              </h3>

              {/* NOTE: Description is removed as the image only shows the Name under the icon */}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
