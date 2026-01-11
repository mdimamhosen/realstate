"use client";
import SiteFooter from "@/component/SiteFooter";
import React from "react";
 
import QuickQuote from "@/component/QuickQuote";

const PaintingServicesCard: React.FC = () => {
  const cardBackgroundColor = "#eef6ff";
  const titleColor = "#1c398e";

  return (
    <div 
      className="relative h-[70vh] flex items-end justify-start overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: "url('https://i.postimg.cc/JhrbM62R/image6.jpg')",
        backgroundPosition: 'center',
        backgroundSize: 'cover', 
      }}
    >
      <div
        className="relative z-20 mx-4 w-full max-w-lg rounded-lg p-8 shadow-xl md:mx-0 md:mb-[10vh] md:ml-[10%] md:p-10 mb-8"
        style={{ backgroundColor: cardBackgroundColor }}
      >
        
        <h2
          className="mb-3 text-xl font-medium"
          style={{ color: titleColor }}
        >
          Landed Property Painting Services
        </h2>

        <h1 className="mb-6 text-3xl font-extrabold text-gray-800 leading-tight">
          In Singapore That Survive The Monsoon Season
        </h1>

        <p className="mb-8 text-sm leading-relaxed text-gray-600">
          Let us pressure-wash, treat algae, seal cracks, waterproof vulnerable
          areas, then apply weather-resistant coatings. Interior and exterior
          work is coordinated under one quote.
        </p>

        <a
          href="https://wa.me/6583045731?text=Hi%20Chan%20Men%20Construction,%20I%20would%20like%20to%20get%20a%20free%20quote%20for%20lime%20wash%20painting%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded px-6 py-3 font-bold tracking-wide text-white shadow transition-all duration-200 hover:opacity-90 md:w-auto"
          style={{ backgroundColor: "#25D366" }}
        >
          <svg 
            className="mr-2 h-5 w-5" 
            fill="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
          GET A FREE QUOTE
        </a>
      </div>
    </div>
  );
};

interface ServiceCardProps {
  title: string;
  description: string;
  imageUrl: string;
  imageOnLeft?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  imageUrl,
  imageOnLeft = true,
}) => (
  <div
    className={`flex flex-col ${imageOnLeft ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-6 rounded-lg bg-white p-4 md:p-8`}
  >
    <div
      className={`w-full md:w-5/12 ${imageOnLeft ? "md:mr-8" : "md:ml-8"} mb-4 md:mb-0`}
    >
      <div className="h-48 w-full overflow-hidden rounded-md shadow-lg md:h-64">
            <img
              src={imageUrl}
              alt={title}
              className="object-cover"
     
              sizes="(max-width: 768px) 100vw, 50vw"
            />
      </div>
    </div>
    <div className="w-full md:w-7/12">
      <h3
        className="mb-3 text-xl font-semibold md:text-2xl"
        style={{ color: "#1c398e" }}
      >
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-gray-700 md:text-base">
        {description}
      </p>
    </div>
  </div>
);

export const WhatWeOffer: React.FC = () => {
  return (
    <div className="bg-gray-50 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          className="mb-12 text-center text-3xl font-bold"
          style={{ color: "#1c398e" }}
        >
          What We Offer
        </h2>
        <div className="space-y-16">
          <ServiceCard
            title="Exterior Facade Restoration"
            description="We pressure-wash dirt and algae buildup, scrape peeling sections down to stable concrete, and fill cracks and repair spalling (water seeps through tiny gaps, expands during heat, pushes paint off from underneath). We also apply algae-inhibiting primer and UV-resistant topcoats rated for direct sun."
            imageUrl="https://images.unsplash.com/photo-1764385827473-f897c87aa668?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            imageOnLeft={true}
          />

          <ServiceCard
            title="Interior Repainting Across Multiple Floors"
            description="We paint bedrooms, living areas, dining rooms, kitchens, and bathrooms – all coordinated across two or three levels. High ceilings and staircases handled with proper equipment (no wobbly ladders or half-finished spots we 'couldn’t reach'), using quality Nippon paints throughout."
            imageUrl="https://i.postimg.cc/2SzLYyHS/image11.jpg"
            imageOnLeft={false}
          />

          <ServiceCard
            title="Roof & Waterproofing"
            description="We repair flashing, reseal joints, and apply breathable waterproofing membranes so roofs and parapets stay dry through heavy tropical storms. Includes crack injection and re-pointing where needed."
            imageUrl="https://i.postimg.cc/2SzLYyHS/image11.jpg"
            imageOnLeft={true}
          />

          <ServiceCard
            title="Full Exterior Recolour & Maintenance"
            description="Complete exterior recolour, algae treatment, and protective topcoats—ideal when you want a refreshed look that lasts. We match existing palettes or propose modern alternatives with long-life coatings."
            imageUrl="https://i.postimg.cc/9M4qkkLT/image14.jpg"
            imageOnLeft={false}
          />
        </div>
      </div>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
}) => {
  return (
    <div className="m-2 flex h-full flex-col items-center rounded-lg bg-white p-8 text-center shadow-lg transition duration-300 hover:shadow-xl">
      <div
        className="mb-4 text-4xl"
        style={{
          color:
            title === "Scaffolding Safety And Complete Access"
              ? "#4CAF50"
              : "#38a85d",
        }}
      >
        {icon}
      </div>
      <h3
        className="mb-3 text-lg leading-snug font-semibold"
        style={{ color: "#1c398e" }}
      >
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-gray-700">{description}</p>
    </div>
  );
};

const BenefitsSection: React.FC = () => {
  const features: FeatureCardProps[] = [
    {
      icon: (
        <span className="text-5xl" style={{ color: "#38a85d" }}>
          &#x1F397;
        </span>
      ),
      title: "We Prep Surfaces So That Paint Actually Bonds",
      description:
        "Contractors skip pressure-washing and primer because preparation takes time, but not us. We clean, scrape, treat, and prime. It's the tedious work that makes exterior paint last seven years instead of peeling after two monsoon seasons.",
    },
    {
      icon: (
        <span className="text-5xl" style={{ color: "#38a85d" }}>
          &#x2614;
        </span>
      ),
      title: "Weather-Resistant Coatings For A Tropical Climate",
      description:
        "Singapore’s sun, rain, and humidity destroy standard exterior formulas fast. That’s why we use algae-inhibiting, UV-blocking, moisture-permeable systems designed for tropical exposure.",
    },
    {
      icon: (
        <span className="text-5xl" style={{ color: "#4CAF50" }}>
          &#x2714;
        </span>
      ),
      title: "Scaffolding Safety And Complete Access",
      description:
        "Proper equipment reaches every surface safely. There are no shortcuts that leave high areas streaky or unpainted. The insurance coverage protects you if accidents happen. Scaffolding setup and breakdown included in quote.",
    },
  ];

  return (
    <div className="py-12 md:py-20" style={{ backgroundColor: "#f0f8ff" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
const PreviousWorkSection: React.FC = () => {
  const workImages: string[] = [
    "https://i.postimg.cc/zX42Pmp6/image16.jpg",
    "https://i.postimg.cc/6pNr15VM/image4.jpg",
    "https://i.postimg.cc/6pNr15VM/image4.jpg",
    "https://i.postimg.cc/DfM55TYM/image3.jpg",
    "https://i.postimg.cc/Jn8SrLWb/paint1.webp",
    "https://i.postimg.cc/Kz9f6ScG/image2.jpg",
  ];

  return (
  <div className="bg-white py-12 md:py-16">
       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
         <h2
           className="mb-10 text-center text-3xl font-bold md:mb-12"
           style={{ color: "#1c398e" }}
         >
           Our Previous Works
         </h2>
 
         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
             {workImages.map((src, index) => (
               <div
                 key={index}
                 className="group w-full aspect-video overflow-hidden rounded shadow-lg transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
               >
                 <div className="relative w-full h-full">
                   <div className="relative w-full h-full">
                     <img
                       src={src}
                       alt={`Previous work example ${index + 1}`}
                       className="object-cover grayscale hover:grayscale-0 transition duration-500 cursor-pointer"
                       
                       sizes="(max-width: 768px) 100vw, 33vw"
                     />
                   </div>
                    
                 </div>
               </div>
             ))}
         </div>
       </div>
     </div>
  );
};

const Page: React.FC = () => {
  return (
    <>
      <PaintingServicesCard />
      <LimeWashCoverage />
      <BenefitsSection />
      <PreviousWorkSection />
            <QuickQuote />

      <SiteFooter />
    </>
  );
};

export default Page;

interface CoverageItem {
  wallSize: string;
  price: string;
}

 
const coverageData: CoverageItem[] = [
  { wallSize: '< 130 sqft', price: '$833' },
  { wallSize: '131-490 sqft', price: '$1483' },
  { wallSize: '491-700 sqft', price: '$2083' },
  { wallSize: '701-1000 sqft', price: '$2683' },
  { wallSize: '1001-1200 sqft', price: '$3683' },
  { wallSize: '1201-1400 sqft', price: '$4683' },
];

const LimeWashCoverage: React.FC = () => {
 
  const headerGradient = 'linear-gradient(180deg, #1c398e 0%, #162a6b 100%)';

  return (
     
    <div className="max-w-xl my-10 mx-auto shadow-2xl rounded-lg overflow-hidden">
      
 
      <div 
        className="text-white p-6 sm:p-8"  
        style={{ background: headerGradient }}
      >
        <h1 className="text-4xl sm:text-5xl font-bold text-center mb-1">
          Lime Wash
        </h1>
        <p className="text-xl sm:text-2xl font-light text-center opacity-90">
          Walls Coverage
        </p>
      </div>

      {/* Content Section */}
      <div className="bg-white p-6 sm:p-8">
        
        {/* Description Text */}
        <p className="text-gray-700 text-lg mb-8 leading-relaxed">
          A reliable interior paint with a smooth, classic matte finish. It’s designed to last longer, resist mold and mildew, and has a gentle smell that won’t overwhelm your home.
        </p>

        {/* Coverage List */}
        <div className="space-y-4 mb-10">
          {coverageData.map((item, index) => (
            <div key={index} className="flex justify-between items-center text-lg text-gray-800">
              <span className="font-semibold whitespace-nowrap">
                Wall size: {item.wallSize}
              </span>
              <span className="grow border-b border-dotted border-gray-400 mx-3 h-0"></span>
              <span className="font-bold text-[#1c398e]">
                Price: {item.price}
              </span>
            </div>
          ))}
        </div>

        {/* Call-to-Action Button */}
        <a 
          href="https://wa.me/6583045731?text=Hi%20Chan%20Men%20Construction,%20I%20would%20like%20to%20get%20a%20free%20quote%20for%20lime%20wash%20painting%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold py-4 rounded-md text-xl transition duration-200 shadow-md"
        >
          <svg 
            className="mr-3 h-6 w-6" 
            fill="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
          GET A FREE QUOTE
        </a>
      </div>
    </div>
  );
};