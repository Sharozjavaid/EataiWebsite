import React from 'react';

// Dashboard screenshot (main)
export const DeviceMockupScreen: React.FC = () => {
  return (
    <div className="w-64 md:w-72 h-auto device-mockup shadow-2xl mx-auto bg-white overflow-hidden flex flex-col">
      <img 
        src="/IMG_2969.PNG" 
        alt="Eat AI Dashboard" 
        className="w-full h-auto object-cover rounded-xl"
      />
    </div>
  );
};

// Food logging screenshot (smaller display)
export const DeviceMockupScreenSmall: React.FC = () => {
  return (
    <div className="w-56 h-auto device-mockup shadow-xl bg-white overflow-hidden flex flex-col">
      <img 
        src="/IMG_2968.PNG" 
        alt="Eat AI Food Logging" 
        className="w-full h-auto object-cover rounded-xl"
      />
    </div>
  );
};

// Custom app mockup screen 
export const DeviceMockupCustom: React.FC = () => {
  return (
    <div className="w-full h-auto device-mockup shadow-2xl mx-auto bg-white overflow-hidden flex flex-col">
      <img 
        src="/IMG_2970.PNG" 
        alt="Eat AI Nutri Chat" 
        className="w-full h-auto object-cover rounded-xl"
      />
    </div>
  );
};
