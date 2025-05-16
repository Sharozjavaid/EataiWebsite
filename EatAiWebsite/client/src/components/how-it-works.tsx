import { FC } from "react";
import { motion } from "framer-motion";

const features = [
  {
    title: "Welcome to Your Dashboard",
    description: "Track your calories and nutrition goals with intuitive charts and visualizations tailored to your specific needs.",
    imageSrc: "/IMG_2969.PNG"
  },
  {
    title: "Log Food Your Way",
    description: "Take a photo of your meal, speak to the app, or text your food - whatever is easiest for you.",
    imageSrc: "/IMG_2968.PNG"
  },
  {
    title: "AI Nutritionist",
    description: "Get personalized insights, recommendations, and answers to all your nutrition questions.",
    imageSrc: "/IMG_2970.PNG"
  }
];

const HowItWorks: FC = () => {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-neutral-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">How Eat AI Works</h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
            Meet your personal AI nutritionist that makes healthy eating simple.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-6 w-full max-w-[280px]">
                <img 
                  src={feature.imageSrc} 
                  alt={feature.title} 
                  className="w-full h-auto object-cover rounded-xl"
                />
              </div>
              <h3 className="text-xl font-display font-semibold mb-2 text-center">{feature.title}</h3>
              <p className="text-neutral-600 text-center">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
