"use client";
import { motion } from 'framer-motion';
 

const PaintingBenefitsImageMatch = () => {
  return (
    // Full width container with the light blue-gray background matching the image
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex w-full justify-center bg-[#edf6ff] py-12 md:py-20">
      {/* Max-width container to center content */}
      <div className="mx-auto max-w-7xl px-4">
        {/* Title */}
        <h1 className="mb-10 text-center text-3xl font-bold text-[#1A4B9F] md:text-4xl">
          Why Do Old Buildings FAIL Faster?
        </h1>

        {/* --- Top Section: Image, Intro, and Causes of Failure --- */}
        <div className="mb-12 flex flex-col gap-8 md:flex-row">
          {/* Image Column (Responsive) */}
          <div className="flex items-start justify-center md:w-1/2">
            <div className="w-full overflow-hidden shadow-lg">
              {/* The image fills a responsive height that increases at larger breakpoints */}
              <div className="relative h-52 w-full md:h-72 lg:h-[420px]">
                <img
                width={600}
                height={400}
                  src="https://i.postimg.cc/zvBtvD2g/image1.jpg"
                  alt="Interior of an old room showing ceiling fan and simple walls"
                  className="h-full w-full rounded-md object-cover"
                />
              </div>
            </div>
          </div>

          {/* Text Column */}
          <div className="text-gray-700 md:w-1/2">
            <p className="mb-4 text-sm">
              Singapore&apos;s humidity, afternoon rain, and temperature swings
              attack older buildings differently, that&apos;s why paint that worked
              fine 15 years ago fails now because:
            </p>
            <ul className="ml-4 list-inside list-disc space-y-2 text-sm">
              {/* ALL TEXT IS NOW NORMAL */}
              <li>Concrete ages and develops micro-cracks.</li>
              <li>
                Water seeps in, expands during heat, and pushes paint off from
                underneath.
              </li>
              <li>You see bubbling and peeling [the real damage is deeper]</li>
              <li>
                Painting over cracks without treating them means failure within
                months.
              </li>
            </ul>
          </div>
        </div>

        {/* --- Middle Section: Mould and Moisture --- */}
        <div className="mb-12 text-sm text-gray-700">
          <p>
            Moreover, mould grows where moisture gets trapped. Bathrooms,
            kitchens, and air-conditioning areas stay damp. Standard paint seals
            moisture in, creating perfect conditions for black spots.
            Anti-fungal treatments, and breathable coatings fix this properly.
          </p>
        </div>

        {/* --- Bottom Section: Cheap Jobs and Weather Exposure --- */}
        <div className="mb-8 text-gray-700">
          <p className="mb-4 text-sm">
            Now, previous cheap jobs compound the problem. Watered-down paint,
            skipped primer, one thin coat, and budget work that degraded fast.
            Now you&apos;re repainting sooner, spending more time.
          </p>
          <ul className="ml-4 list-inside list-disc space-y-2 text-sm">
            {/* ALL TEXT IS NOW NORMAL */}
            <li>Weather exposure accelerates everything.</li>
            <li>
              Exterior walls face direct sun, heavy rain, and algae growth
            </li>
            <li>
              Without weather-resistant coatings, paint fades within 2-5 years
            </li>
          </ul>
        </div>

        {/* --- Concluding Sentence --- */}
        <div className="mt-8 border-t border-gray-300 pt-4 text-sm text-gray-700">
          <p>
            Proper painting protects your investment, while cheap painting just
            delays the next round of problems.
          </p>
        </div>
      </div>
    </motion.section>
  );
};

export default PaintingBenefitsImageMatch;
