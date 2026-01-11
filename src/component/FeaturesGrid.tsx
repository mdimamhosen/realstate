/* eslint-disable @typescript-eslint/no-explicit-any */

import { motion } from "framer-motion";
import {
  Paintbrush,
  RefreshCcw,
  Wallet,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Paintbrush,
    iconColor: "#F97316",
    iconBg: "#FFF7ED",
    title: "Best Budget Painting In Singapore",
    description:
      "Getting your walls painted doesn't have to cost a fortune. We offer painting services in Singapore at a cost you can easily afford. And we never compromise on the quality of our service. You'll get the same premium level of service that your walls would feel proud of.",
  },
  {
    icon: RefreshCcw,
    iconColor: "#3B82F6",
    iconBg: "#EFF6FF",
    title: "A Fresh Aesthetic, As Good As New",
    description:
      "Chan Men Construction PTE. LTD. fixes everything from cracked walls, faded exteriors, and mould spots that keep coming back. We work on old HDB flats, aging condos, and landed properties where paint has failed and cheap solutions won't last.",
  },
  {
    icon: Wallet,
    iconColor: "#1c398e",
    iconBg: "#EFF6FF",
    title: "Transparent Pricing",
    description:
      "When you get our painting services in Singapore, you'll see what you're paying for before work starts, with every quote breaking down wall preparation, crack repairs, anti-mould treatments, paint brands, and coat numbers. Reliable Nippon paints come standard (not as upgrades you discover later).",
  },
  {
    icon: ShieldCheck,
    iconColor: "#10B981",
    iconBg: "#F0FDF4",
    title: "Long-Lasting Painting For Long-Lasting Buildings",
    description:
      "Our crews protect your furniture, clean up daily, and finish on schedule. We've spent years learning how Singapore's humidity attacks old walls, which prep steps prevent peeling, and which paint systems hold up.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as any },
  },
};

const iconVariants = {
  hidden: { scale: 0, rotate: -180 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring" as const,
      stiffness: 200,
      damping: 15,
      delay: 0.2,
    },
  },
};

const FeaturesGrid = () => {
  return (
    <div className="pb-24" style={{ backgroundColor: "#F8FAFC" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{
            border: "1px solid rgb(226, 232, 240)",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`flex h-full flex-col p-8`}
                style={{
                  backgroundColor: index < 2 ? "white" : "#1D4ED8",
                  color: index < 2 ? "#1E293B" : "white",
                  borderRight:
                    index < features.length - 1
                      ? "1px solid rgb(226, 232, 240)"
                      : "none",
                }}
              >
                {/* Icon with Animation */}
                <motion.div
                  variants={iconVariants}
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl shadow-lg`}
                  style={{
                    backgroundColor:
                      index < 2 ? feature.iconBg : "rgba(255, 255, 255, 0.15)",
                  }}
                  whileHover={{
                    scale: 1.1,
                    rotate: 5,
                    transition: { duration: 0.2 },
                  }}
                >
                  <IconComponent
                    className="h-7 w-7"
                    style={{ color: index < 2 ? feature.iconColor : "white" }}
                    strokeWidth={2}
                  />
                </motion.div>

                

                {/* Title */}
                <h3 className={`text-xl font-bold`}>{feature.title}</h3>

                {/* Description */}
                <p
                  className={`mt-4 flex-1 text-base`}
                  style={{ color: index < 2 ? "#475569" : "#BFDBFE" }}
                >
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default FeaturesGrid;
