 
import { Shield, BadgeCheck, Star } from "lucide-react";
import { motion } from "framer-motion";

const TrustBadges = () => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-extrabold text-slate-900">
            Why Trust Us
          </h3>
          <p className="mt-2 text-slate-600">
            Professionalism, safety and quality guaranteed
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-3 rounded-lg bg-white p-6 text-center shadow-sm">
            <Shield className="h-10 w-10 text-blue-600" />
            <h4 className="font-semibold text-slate-900">Insured & Bonded</h4>
            <p className="text-sm text-slate-600">
              All teams are fully insured for your safety.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 rounded-lg bg-white p-6 text-center shadow-sm">
            <BadgeCheck className="h-10 w-10 text-blue-600" />
            <h4 className="font-semibold text-slate-900">
              Certified Professionals
            </h4>
            <p className="text-sm text-slate-600">
              Skilled teams, reference-checked and trained.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 rounded-lg bg-white p-6 text-center shadow-sm">
            <Star className="h-10 w-10 text-blue-600" />
            <h4 className="font-semibold text-slate-900">Quality Materials</h4>
            <p className="text-sm text-slate-600">
              We use trusted brands and warranties on products.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default TrustBadges;
