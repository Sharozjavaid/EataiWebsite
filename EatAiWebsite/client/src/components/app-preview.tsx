import { FC } from "react";
import { motion } from "framer-motion";

// App screen preview cards
const screenPreviews = [
  {
    title: "Personalized Dashboard",
    description: "View your daily progress at a glance with intuitive visuals.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
      </svg>
    )
  },
  {
    title: "Easy Food Logging",
    description: "Log meals through text, voice, or photos with AI assistance.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  },
  {
    title: "AI Nutritionist Chat",
    description: "Get personalized meal recommendations and nutrition advice.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    )
  }
];

const AppPreview: FC = () => {
  return (
    <section className="py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Meet Your New AI Nutritionist
          </h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
            Beautiful design meets powerful AI to transform your nutrition tracking experience.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {screenPreviews.map((screen, index) => (
            <motion.div
              key={index}
              className="relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden shadow-lg transform transition-transform hover:scale-105 duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Placeholder color background with app-like appearance */}
              <div className={`w-full h-full ${index === 0 ? 'bg-primary/10' : index === 1 ? 'bg-secondary/10' : 'bg-neutral-200'} flex flex-col`}>
                <div className="w-full h-12 bg-neutral-800 flex items-center justify-center">
                  <div className="w-20 h-5 rounded-full bg-neutral-600"></div>
                </div>
                <div className="flex-1 flex items-center justify-center p-6">
                  <div className={`w-16 h-16 rounded-full ${index === 0 ? 'bg-primary' : index === 1 ? 'bg-secondary' : 'bg-neutral-400'} flex items-center justify-center`}>
                    {screen.icon}
                  </div>
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <h3 className="text-white text-xl font-semibold">{screen.title}</h3>
                <p className="text-white/80 mt-2">{screen.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppPreview;
