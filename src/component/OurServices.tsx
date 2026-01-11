 
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const services = [
  {
    title: "HDB Painting Service",
    subtitle:
      "Built for resale flats where paint peels near windows and bathrooms.",
    desc: "We repair cracks properly, treat mould at its source, apply anti-fungal primers, and use low‑VOC paints safe for families. Most projects finish in 2–4 days, with budget‑friendly packages that don’t skip surface prep.",
    img: "https://i.postimg.cc/Kz9f6ScG/image2.jpg",
    href: "/services/hdb",
  },
  {
    title: "Condo Painting Service",
    subtitle: "Designed around MCST rules and lift protection",
    desc: "Odourless formulas come standard. We coordinate timing with building management, handle high ceilings, and protect premium finishes, offering multiple package tiers (all with proper prep).",
    img: "https://i.postimg.cc/DfM55TYM/image3.jpg",
    href: "/services/condo",
  },
  {
    title: "Landed Property Painting",
    subtitle: "Interior and exterior work for tropical conditions",
    desc: "We address algae, boundary wall stains, and roof exposure with specialized coatings that resist UV breakdown and monsoon damage. We manage scaffolding and weather windows.",
    img: "https://i.postimg.cc/6pNr15VM/image4.jpg",
    href: "/services/landed",
  },
  {
    title: "Lime Wash Paint Service",
    subtitle: "Natural, breathable finish for feature walls",
    desc: "A zero‑VOC lime wash that creates soft texture and matte elegance. Breathable and better at resisting mould in humid rooms—ideal for homeowners seeking character without chemical off‑gassing.",
    img: "https://i.postimg.cc/JhrbM62R/image6.jpg",
    href: "/services/lime-wash",
  },
];

export default function OurServices() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto max-w-7xl px-4 py-16"
      aria-labelledby="our-services"
    >
      <div className="mb-10 text-center">
        <h2 id="our-services" className="text-3xl font-bold text-blue-900">
          Our Services
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-gray-600">
          Tailored painting services for HDB, condos, landed properties and
          specialty finishes — all with proper surface preparation and
          family‑friendly products.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {services.map((s) => (
          <article
            key={s.title}
            className="flex flex-col overflow-hidden rounded-lg bg-white shadow-md"
          >
            <div className="relative h-64 w-full">
              <img src={s.img} alt={s.title}   className="object-cover" />
            </div>

            <div className="flex flex-1 flex-col p-8">
              <h3 className="text-2xl font-semibold text-blue-900">
                {s.title}
              </h3>
              <p className="mt-2 mb-4 text-sm text-gray-600">{s.subtitle}</p>
              <p className="flex-1 text-sm leading-relaxed text-gray-700">
                {s.desc}
              </p>

              <div className="mt-6">
                <Link
                  to={s.href}
                  className="inline-block rounded-md bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
