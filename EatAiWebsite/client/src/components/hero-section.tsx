import { FC } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { DeviceMockupScreen, DeviceMockupScreenSmall } from "../utils/device-mockups";

const HeroSection: FC = () => {
  return (
    <section className="pt-28 pb-16 md:pt-40 md:pb-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-neutral-100 -skew-y-3 transform origin-top-right -translate-y-36"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row items-center">
          <motion.div 
            className="lg:w-1/2 mb-10 lg:mb-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
              Your Personal <span className="text-primary">AI Nutritionist</span> in Your Pocket
            </h1>
            <p className="text-lg md:text-xl text-neutral-600 mb-8 max-w-lg">
              Log your calories by simply texting, talking, or taking a picture. Get personalized nutrition advice from an AI that knows you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a href="#waitlist">
                <Button 
                  className="bg-primary hover:bg-primary-dark text-white text-lg font-medium py-3 px-8 rounded-full transition-colors shadow-lg hover:shadow-xl w-full sm:w-auto flex justify-center items-center"
                >
                  <span>Join the Waitlist</span>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 ml-2" 
                    viewBox="0 0 20 20" 
                    fill="currentColor"
                  >
                    <path 
                      fillRule="evenodd" 
                      d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" 
                      clipRule="evenodd" 
                    />
                  </svg>
                </Button>
              </a>
              <a href="#how-it-works">
                <Button 
                  variant="outline" 
                  className="bg-white border-2 border-neutral-200 hover:border-neutral-300 text-neutral-800 text-lg font-medium py-3 px-8 rounded-full transition-colors w-full sm:w-auto flex justify-center items-center"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 mr-2 text-primary" 
                    viewBox="0 0 20 20" 
                    fill="currentColor"
                  >
                    <path 
                      fillRule="evenodd" 
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" 
                      clipRule="evenodd" 
                    />
                  </svg>
                  <span>See How It Works</span>
                </Button>
              </a>
            </div>
            <div className="flex items-center text-neutral-600">
              <div className="flex -space-x-2 mr-4">
                {/* Avatar images with diverse people */}
                {[1, 2, 3, 4].map((i) => (
                  <div 
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white bg-neutral-200 overflow-hidden"
                  >
                    <svg 
                      className="w-full h-full text-neutral-400" 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path 
                        fillRule="evenodd" 
                        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" 
                        clipRule="evenodd" 
                      />
                    </svg>
                  </div>
                ))}
              </div>
              <span>Join <span className="font-semibold">675+</span> people on the waitlist</span>
            </div>
          </motion.div>
          
          <div className="lg:w-1/2 relative">
            <motion.div 
              className="relative lg:absolute lg:-right-10 z-10 float"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Dashboard screenshot */}
              <DeviceMockupScreen />
            </motion.div>
            
            <motion.div 
              className="relative hidden lg:block lg:absolute lg:-right-32 lg:top-40 z-0 float-delayed"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {/* Food logging screenshot */}
              <DeviceMockupScreenSmall />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
