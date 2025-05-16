import { FC } from "react";
import { motion } from "framer-motion";
import { features } from "../utils/features";

const FeaturesSection: FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="features" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Why Choose Eat AI?</h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
            Transform your nutrition journey with AI-powered insights and effortless food tracking.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-2xl border border-neutral-200 transition-all duration-300 feature-card"
              variants={itemVariants}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-5 ${
                index % 2 === 0 ? 'bg-primary/10' : 'bg-secondary/10'
              }`}>
                <feature.icon className={`h-6 w-6 ${
                  index % 2 === 0 ? 'text-primary' : 'text-secondary'
                }`} />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">{feature.title}</h3>
              <p className="text-neutral-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
