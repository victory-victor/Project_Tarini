import React, { useEffect } from 'react';

const HomeGetStarted = () => {
  useEffect(() => {
    if (window.UnicornStudio?.isInitialized) return;

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.31/dist/unicornStudio.umd.js';
    script.async = true;
    script.onload = () => {
      if (!window.UnicornStudio.isInitialized) {
        window.UnicornStudio.init();
        window.UnicornStudio.isInitialized = true;
      }
    };

    document.body.appendChild(script);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen mt-35 select-none">
      <div
        data-us-project="vJUsJnPTszDwr5fcPFmj"
        style={{ width: 1440, height: 600 }}
      />
    </div>
  );
};

export default HomeGetStarted;
