import ReviewsSlider from "./ReviewsSlider";
import FeaturesGrid from "./FeaturesGrid";
import { motion } from 'framer-motion';

const Services = () => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-white">
      <ReviewsSlider />
      <FeaturesGrid />
    </motion.section>
  );
};

export default Services;
