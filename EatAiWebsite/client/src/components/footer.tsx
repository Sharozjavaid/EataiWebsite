import { FC } from "react";

const Footer: FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-neutral-800 text-white py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          <div className="text-center mb-4">
            <p className="text-neutral-300">
              Copyright &copy; {currentYear} Social Fit LLC. All rights reserved.
            </p>
          </div>
          
          <div className="text-center mb-4">
            <p className="text-neutral-300">
              Made with Love ❤️
            </p>
          </div>
          
          <div className="flex space-x-4 text-sm">
            <a href="/terms" className="text-neutral-400 hover:text-white transition-colors">
              Terms of Service
            </a>
            <span className="text-neutral-600">|</span>
            <a href="/privacy" className="text-neutral-400 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span className="text-neutral-600">|</span>
            <a href="mailto:sharoz75@gmail.com" className="text-neutral-400 hover:text-white transition-colors">
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
