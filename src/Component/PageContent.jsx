import React, { useState, useEffect } from "react";

const PageContent = ({ children }) => {
  const [hideContent, setHideContent] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const navbarHeight = 80; 
      const scrollTop = window.scrollY;

      // Ocultar contenido si el scroll llega a la altura de la barra
      if (scrollTop > navbarHeight) {
        setHideContent(true);
      } else {
        setHideContent(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`page-content ${hideContent ? "hidden" : ""}`}>
      {children}
    </div>
  );
};

export default PageContent;
