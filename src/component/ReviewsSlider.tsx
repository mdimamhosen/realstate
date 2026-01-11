 

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
 

const reviewData = [
  {
    name: "Joey Goh",
    time: "1 month ago",
    content: "Bro Aminul is good, detailed.",
    avatarBg: "bg-red-500",
    avatarText: "J",
    readMore: false,
  },
  {
    name: "CI Teng",
    time: "1 month ago",
    content: "Very good worker. All zudan did very good job Chan Men Construction PTE. LTD.",
    avatarBg: "bg-blue-500",
    avatarText: "C",
    readMore: false,
  },
  {
    name: "KengLai Yap",
    time: "1 month ago",
    content:
      "Chan Men Construction PTE. LTD. is very professional. Cheapest painting in the market. Manage to do the painting for my condo with very high standard...",
    avatarBg: "bg-yellow-500",
    avatarText: "K",
    readMore: true,
  },
  {
    name: "Joseph Chu",
    time: "1 month ago",
    content:
      "Though there were some unwanted paint marks on places not meant for paint, they were willing to send someone up to...",
    avatarBg: "bg-blue-700",
    avatarText: "J",
    readMore: true,
  },
  {
    name: "Tiong Khee Goh",
    time: "1 month ago",
    content: "Good printer mr All zudan good service Chan Men Construction PTE. LTD.",
    avatarBg: "bg-red-700",
    avatarText: "T",
    readMore: false,
  },
  {
    name: "Adrian Tan",
    time: "1 month ago",
    content:
      "Great job done! Very fast and efficient. The entire process is easy and very customer friendly. Definitely gonna going for them...",
    avatarBg: "bg-green-700",
    avatarText: "A",
    readMore: true,
  },
  {
    name: "Haney Minhaj",
    time: "1 month ago",
    content:
      "Very helpful and tried their very best to meet my expectations. Skillful worker such as Jueel understands what I want.",
    avatarBg: "bg-pink-500",
    avatarText: "H",
    readMore: true,
  },
  {
    name: "Jimmy Ng",
    time: "1 month ago",
    content:
      "Excellent Painting Work by Chan Men Construction PTE. LTD. – Truly Deserves 5 Stars! I am very happy and fully satisfied with the painting service provided by Chan Men Construction PTE. LTD...",
    avatarBg: "bg-orange-500",
    avatarText: "J",
    readMore: true,
  },
];

const CARD_WIDTH = 320;
const GAP = 16;

type ReviewCardProps = {
  name: string;
  time: string;
  content: string;
  avatarBg: string;
  avatarText: string;
  readMore?: boolean;
};

const ReviewCard = ({
  name,
  time,
  content,
  avatarBg,
  avatarText,
  readMore = false,
}: ReviewCardProps) => (
  <div className="w-80 max-w-sm shrink-0 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
    <div className="flex items-center space-x-2">
      <div
        className={`h-8 w-8 ${avatarBg} flex items-center justify-center rounded-full text-sm font-semibold text-white`}
      >
        {avatarText}
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-slate-900">{name}</p>
        <p className="text-xs text-slate-500">{time}</p>
      </div>
      <img
        src="https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Google"
        className="h-4 w-4 opacity-70"
        width={16}
        height={16}
      />
    </div>
    <div className="mt-2 text-sm text-yellow-500">★★★★★</div>
    <p className="mt-1 line-clamp-3 text-sm text-slate-700">{content}</p>
    {readMore && (
      <span className="mt-1 block cursor-pointer text-xs text-blue-600 hover:text-blue-700">
        Read more
      </span>
    )}
  </div>
);

const ReviewsSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const cardsPerView = 3;
  const totalSlides = reviewData.length;
  const maxSlide = Math.max(0, totalSlides - cardsPerView);

  const handleNext = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, maxSlide));
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  const slideTranslateX = -(currentSlide * (CARD_WIDTH + GAP));

  return (
    <div className="relative bg-slate-50 py-12">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Slider Controls */}
        <div className="pointer-events-none absolute top-1/2 right-0 left-0 hidden -translate-y-1/2 lg:block">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <button
              onClick={handlePrev}
              disabled={currentSlide === 0}
              className={`pointer-events-auto absolute top-0 -left-12 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white shadow-md transition ${currentSlide === 0 ? "cursor-not-allowed opacity-50" : "hover:bg-slate-50"}`}
            >
              <ChevronLeft className="h-5 w-5 text-slate-700" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentSlide >= maxSlide}
              className={`pointer-events-auto absolute top-0 -right-12 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white shadow-md transition ${currentSlide >= maxSlide ? "cursor-not-allowed opacity-50" : "hover:bg-slate-50"}`}
            >
              <ChevronRight className="h-5 w-5 text-slate-700" />
            </button>
          </div>
        </div>

        {/* Slider Track and Cards */}
        <div className="overflow-x-auto lg:overflow-hidden">
          <motion.div
            className="flex space-x-4 lg:flex"
            animate={{ x: slideTranslateX }}
            transition={{ type: "tween", duration: 0.5 }}
          >
            {/* Fixed Left Review Profile */}
            <div className="w-80 max-w-sm shrink-0 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-start space-x-3">
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full">
                  <img
                    src="https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Chan Men Construction PTE. LTD."
                    className="h-full w-full object-cover"
                    width={500}
                    height={500}
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Chan Men Construction PTE. LTD.
                  </p>
                  <div className="flex items-center text-sm text-yellow-500">
                    {"★★★★★"}
                    <span className="ml-1 text-xs text-slate-500">
                      37 Google reviews
                    </span>
                  </div>
                </div>
              </div>
              <button className="mt-4 w-full rounded-md border border-slate-300 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
                Write a review
              </button>
            </div>

            {/* Movable Review Cards */}
            {reviewData.map((review, index) => (
              <ReviewCard
                key={index}
                name={review.name}
                time={review.time}
                content={review.content}
                avatarBg={review.avatarBg}
                avatarText={review.avatarText}
                readMore={review.readMore}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ReviewsSlider;
