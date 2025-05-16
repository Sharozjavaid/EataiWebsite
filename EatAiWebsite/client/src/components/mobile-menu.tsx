import { FC } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";

interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  links: { name: string; href: string }[];
}

const MobileMenu: FC<MobileMenuProps> = ({ isOpen, setIsOpen, links }) => {
  const handleClick = () => {
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="md:hidden bg-white shadow-lg absolute w-full"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 py-3 flex flex-col space-y-4">
            {links.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-neutral-700 hover:text-primary font-medium py-2"
                onClick={handleClick}
              >
                {item.name}
              </a>
            ))}
            <a
              href="#waitlist"
              onClick={handleClick}
              className="inline-block"
            >
              <Button
                className="w-full bg-primary hover:bg-primary-dark text-white px-5 py-3 rounded-full font-medium transition-colors text-center"
                variant="default"
              >
                Join Waitlist
              </Button>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
