
import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const imageTiers = [
  {
    id: 1,
    name: "Basic Anti-Mould",
    product: "Nippon Matex White",
    price: 275,
    colors: "White Only",
    imageUrl: "https://i.postimg.cc/7YXHjK0m/paint3.webp",
    description:
      "A high-quality, smooth finish paint that's easy to apply and covers well. Ideal for both interior and exterior use, with a gentle smell.",
    pricing: [
      { type: "2 Room HDB", price: 594 },
      { type: "3 Room HDB", price: 644 },
      { type: "4 Room HDB", price: 694 },
      { type: "5 Room HDB", price: 894 },
      { type: "Executive Apartment", price: 994 },
      { type: "Executive Mansionette", price: 1244 },
    ],
    headerColor: "bg-[#DD313D]",
    buttonColor: "bg-[#4CAF50]",
  },
  {
    id: 2,
    name: "Budget Friendly",
    product: "Nippon Vinilex 5000",
    price: 318,
    imageUrl: "https://i.postimg.cc/L6sKg2ZF/paint2.webp",
    colors: "1 Colour Only",
    description:
      "A reliable interior paint with a smooth matte finish. Designed to last longer, resist mold and mildew.",
    pricing: [
      { type: "2 Room HDB", price: 644 },
      { type: "3 Room HDB", price: 694 },
      { type: "4 Room HDB", price: 894 },
      { type: "5 Room HDB", price: 994 },
      { type: "Executive Apartment", price: 1094 },
      { type: "Executive Mansionette", price: 1244 },
    ],
    headerColor: "bg-[#F3C130]",
    buttonColor: "bg-[#4CAF50]",
  },
  {
    id: 3,
    name: "Washable",
    product: "Nippon EasyWash Supreme",
    price: 358,
    colors: "Up to 2 Colours",
    imageUrl: "https://i.postimg.cc/Jn8SrLWb/paint1.webp",
    description:
      "Premium paint resisting stains, fading, and mold. Perfect for high-traffic homes and easy to clean.",
    pricing: [
      { type: "2 Room HDB", price: 658 },
      { type: "3 Room HDB", price: 878 },
      { type: "4 Room HDB", price: 978 },
      { type: "5 Room HDB", price: 1078 },
      { type: "Executive Apartment", price: 1178 },
      { type: "Executive Mansionette", price: 1378 },
    ],
    headerColor: "bg-[#00B4F0]",
    buttonColor: "bg-[#4CAF50]",
  },
];

const PaintingServicesMatch = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = imageTiers.length;

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  return (
    <section className="bg-white py-12 font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold text-slate-800">
            Professional Painting For Every Space
          </h2>
          <p className="mx-auto mt-2 max-w-4xl text-sm text-slate-500">
            Whether you&apos;re painting an HDB or office, we offer affordable
            professional painting with Nippon Paint.
          </p>
        </div>

        {/* SLIDER for mobile, grid for desktop */}
        <div className="block lg:hidden">
          <div className="relative">
            {/* Controls */}
            <button
              onClick={handlePrev}
              className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-lg hover:bg-gray-50"
            >
              <ChevronLeft className="h-5 w-5 text-gray-700" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-lg hover:bg-gray-50"
            >
              <ChevronRight className="h-5 w-5 text-gray-700" />
            </button>

            <div className="overflow-hidden rounded-lg">
              <motion.div
                className="flex"
                animate={{ x: -currentSlide * 100 + '%' }}
                transition={{ type: 'tween', duration: 0.5 }}
              >
                {imageTiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="w-full flex-shrink-0 px-2"
                  >
                    <motion.div
                      className="flex max-w-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg"
                    >
                      {/* Header */}
                      <div
                        className={`p-4 ${tier.headerColor} text-center text-lg font-bold text-white`}
                      >
                        {tier.name}
                      </div>

                      {/* Content */}
                      <div className="flex flex-1 flex-col p-4">
                        <div className="mb-4 flex items-center justify-between">
                          <div className="w-1/3">
                            <div className="h-32 w-full rounded-md overflow-hidden">
                              <img
                                src={tier.imageUrl}
                                alt={tier.product}
                                width={150}
                                height={128}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>

                          <div className="w-2/3 pl-2">
                            <p className="text-xl font-bold text-slate-800">
                              {tier.product}
                            </p>

                            <div className="mt-1">
                              <span className="text-lg font-extrabold text-[#DD313D]">
                                ${tier.price}
                              </span>
                              <span className="text-sm text-slate-700">/Room</span>
                            </div>

                            <span className="mt-1 rounded-sm border border-slate-300 px-1 py-0.5 text-xs font-semibold text-slate-600">
                              {tier.colors}
                            </span>
                          </div>
                        </div>

                        <p className="mb-6 border-b border-slate-200 pb-4 text-xs text-slate-600">
                          {tier.description}
                        </p>

                        <div className="flex-1 space-y-2">
                          {tier.pricing.map((item, index) => (
                            <div
                              key={index}
                              className="flex justify-between border-b border-dashed border-slate-300 py-1 text-sm"
                            >
                              <span className="text-sm font-semibold text-[#01A7C5]">
                                {item.type}
                              </span>
                              <span className="text-sm font-bold text-[#01A7C5]">
                                ${item.price}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* CTA */}
                      <div className="p-4 pt-0">
                        <a
                          href="https://wa.me/6583045731?text=Hi%20Chan%20Men%20Construction,%20I%20would%20like%20to%20get%20a%20free%20quote%20for%20painting%20services."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-center rounded-md bg-[#25D366] py-2 text-sm font-bold text-white hover:bg-[#20BA5A] transition-colors"
                        >
                          <svg 
                            className="mr-2 h-4 w-4" 
                            fill="currentColor" 
                            viewBox="0 0 24 24" 
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                          </svg>
                          GET A FREE QUOTE
                        </a>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Dots for mobile */}
          <div className="mt-8 flex justify-center space-x-2">
            {imageTiers.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 w-2 rounded-full ${
                  index === currentSlide ? 'bg-slate-800' : 'bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Grid for desktop */}
        <div className="hidden lg:grid lg:grid-cols-3 lg:gap-6">
          {imageTiers.map((tier) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: tier.id * 0.1 }}
              className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg"
            >
              {/* Header */}
              <div
                className={`p-4 ${tier.headerColor} text-center text-lg font-bold text-white`}
              >
                {tier.name}
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div className="w-1/3">
                    <div className="h-32 w-full rounded-md overflow-hidden">
                      <img
                        src={tier.imageUrl}
                        alt={tier.product}
                        width={150}
                        height={128}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="w-2/3 pl-2">
                    <p className="text-xl font-bold text-slate-800">
                      {tier.product}
                    </p>

                    <div className="mt-1">
                      <span className="text-lg font-extrabold text-[#DD313D]">
                        ${tier.price}
                      </span>
                      <span className="text-sm text-slate-700">/Room</span>
                    </div>

                    <span className="mt-1 rounded-sm border border-slate-300 px-1 py-0.5 text-xs font-semibold text-slate-600">
                      {tier.colors}
                    </span>
                  </div>
                </div>

                <p className="mb-6 border-b border-slate-200 pb-4 text-xs text-slate-600">
                  {tier.description}
                </p>

                <div className="flex-1 space-y-2">
                  {tier.pricing.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between border-b border-dashed border-slate-300 py-1 text-sm"
                    >
                      <span className="text-sm font-semibold text-[#01A7C5]">
                        {item.type}
                      </span>
                      <span className="text-sm font-bold text-[#01A7C5]">
                        ${item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="p-4 pt-0">
                <a
                  href="https://wa.me/6583045731?text=Hi%20Chan%20Men%20Construction,%20I%20would%20like%20to%20get%20a%20free%20quote%20for%20painting%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center rounded-md bg-[#25D366] py-2 text-sm font-bold text-white hover:bg-[#20BA5A] transition-colors"
                >
                  <svg 
                    className="mr-2 h-4 w-4" 
                    fill="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  GET A FREE QUOTE
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PaintingServicesMatch;
