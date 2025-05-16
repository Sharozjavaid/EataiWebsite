export const initSmoothScroll = () => {
  // Handle smooth scrolling for anchor links
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const link = target.closest('a');
    
    if (link && link.hash && link.hash.startsWith('#') && link.pathname === window.location.pathname) {
      e.preventDefault();
      
      const targetElement = document.querySelector(link.hash);
      if (targetElement) {
        // Adjust for fixed header height
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }
  });
};
