
import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    id: 1,
    name: "Sarah Tan",
    location: "Tampines",
    rating: 5,
    review:
      "Excellent service! The team was professional, punctual, and did an amazing job with our aircon servicing. Highly recommended!",
    service: "Aircon Servicing",
    date: "2 weeks ago",
    avatar: "ST",
  },
  {
    id: 2,
    name: "Michael Wong",
    location: "Jurong West",
    rating: 5,
    review:
      "Very impressed with the quality of work. They completed our home renovation on time and within budget. The attention to detail was outstanding.",
    service: "Home Renovation",
    date: "1 month ago",
    avatar: "MW",
  },
  {
    id: 3,
    name: "Priya Kumar",
    location: "Bedok",
    rating: 5,
    review:
      "Great experience from start to finish. The electrical work was done professionally and they cleaned up after themselves. Will definitely use again!",
    service: "Electrical Work",
    date: "3 weeks ago",
    avatar: "PK",
  },
  {
    id: 4,
    name: "David Lim",
    location: "Punggol",
    rating: 5,
    review:
      "Outstanding painting service! The team was meticulous and the finish is flawless. They transformed our home beautifully.",
    service: "Painting Service",
    date: "1 week ago",
    avatar: "DL",
  },
  {
    id: 5,
    name: "Jennifer Ng",
    location: "Hougang",
    rating: 5,
    review:
      "Reliable and trustworthy contractors. They handled our plumbing issues efficiently and explained everything clearly. Excellent customer service!",
    service: "Plumbing",
    date: "2 months ago",
    avatar: "JN",
  },
];

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = reviews.length - 1;
      if (nextIndex >= reviews.length) nextIndex = 0;
      return nextIndex;
    });
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      paginate(1);
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying]);

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const handlePrevious = () => {
    paginate(-1);
    setIsAutoPlaying(false);
  };

  const handleNext = () => {
    paginate(1);
    setIsAutoPlaying(false);
  };

  // Calculate average rating
  const averageRating = (
    reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length
  ).toFixed(1);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-24">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 h-72 w-72 animate-pulse rounded-full bg-blue-500 blur-3xl"></div>
        <div className="absolute right-10 bottom-20 h-96 w-96 animate-pulse rounded-full bg-purple-500 blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Trusted by hundreds of satisfied customers across Singapore
          </p>

          {/* Rating Summary */}
          <div className="mt-8 flex items-center justify-center gap-8">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-2">
                <span className="text-5xl font-bold text-yellow-400">
                  {averageRating}
                </span>
                <div className="flex flex-col">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <span className="text-sm text-slate-400">
                    {reviews.length} reviews
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Slider Container */}
        <div className="relative mt-16">
          <div className="relative h-[400px] overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                  scale: { duration: 0.2 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={( _, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);
                  if (swipe < -swipeConfidenceThreshold) {
                    paginate(1);
                    setIsAutoPlaying(false);
                  } else if (swipe > swipeConfidenceThreshold) {
                    paginate(-1);
                    setIsAutoPlaying(false);
                  }
                }}
                className="absolute w-full"
              >
                <div className="mx-auto max-w-4xl">
                  <div className="relative rounded-2xl bg-white/10 p-8 backdrop-blur-lg sm:p-12">
                    {/* Quote Icon */}
                    <div className="absolute -top-6 left-8">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 shadow-lg">
                        <Quote className="h-6 w-6 text-white" />
                      </div>
                    </div>

                    {/* Rating Stars */}
                    <div className="mb-6 flex justify-center gap-1">
                      {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="mb-8 text-center text-xl leading-relaxed text-white sm:text-2xl">
                      "{reviews[currentIndex].review}"
                    </p>

                    {/* Reviewer Info */}
                    <div className="flex flex-col items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-xl font-bold text-white shadow-lg">
                        {reviews[currentIndex].avatar}
                      </div>
                      <div className="text-center">
                        <h4 className="text-lg font-bold text-white">
                          {reviews[currentIndex].name}
                        </h4>
                        <p className="text-sm text-slate-300">
                          {reviews[currentIndex].location} •{" "}
                          {reviews[currentIndex].service}
                        </p>
                        <p className="text-xs text-slate-400">
                          {reviews[currentIndex].date}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrevious}
            className="absolute top-1/2 left-0 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur-sm transition-all hover:scale-110 hover:bg-white/30 focus:ring-2 focus:ring-blue-500 focus:outline-none sm:left-4"
            aria-label="Previous review"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute top-1/2 right-0 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur-sm transition-all hover:scale-110 hover:bg-white/30 focus:ring-2 focus:ring-blue-500 focus:outline-none sm:right-4"
            aria-label="Next review"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="mt-8 flex justify-center gap-2">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`h-3 rounded-full transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                index === currentIndex
                  ? "w-8 bg-blue-500"
                  : "w-3 bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to review ${index + 1}`}
            />
          ))}
        </div>

        {/* Auto-play indicator */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="text-sm text-slate-400 transition-colors hover:text-white"
          >
            {isAutoPlaying ? "⏸ Pause" : "▶ Play"} Auto-slide
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
