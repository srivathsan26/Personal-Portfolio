import React from "react";

interface BlobProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  delay?: number;
}

export const YellowBlob: React.FC<BlobProps> = ({
  className = "",
  size = "md",
}) => {
  const sizeClasses = {
    sm: "w-24 h-24",
    md: "w-44 h-44",
    lg: "w-72 h-72",
    xl: "w-96 h-96",
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none rounded-[40%_60%_70%_30%/40%_50%_60%_50%] bg-[#F5E900] blur-xl opacity-20 animate-pulse-glow ${sizeClasses[size]} ${className}`}
    />
  );
};

export const FloatingOrganicOrb: React.FC<{
  className?: string;
  reverse?: boolean;
}> = ({ className = "", reverse = false }) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        reverse ? "animate-float-reverse" : "animate-float-slow"
      } ${className}`}
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full fill-[#F5E900] opacity-80 drop-shadow-[0_0_25px_rgba(245,233,0,0.45)]"
      >
        <path d="M42.7,-64.2C54.9,-57.4,64,-45.3,70.5,-31.8C77.1,-18.3,81.1,-3.4,78.8,10.6C76.5,24.7,67.8,37.8,57.1,48.2C46.3,58.6,33.5,66.3,19.8,70.2C6.1,74.1,-8.5,74.2,-22.4,69.9C-36.3,65.6,-49.5,56.8,-59.7,45C-69.8,33.2,-76.9,18.4,-77.9,3.1C-78.9,-12.3,-73.8,-28.1,-64.1,-40.5C-54.4,-52.8,-40.1,-61.7,-25.9,-67.2C-11.7,-72.6,2.4,-74.6,15.6,-71.8C28.8,-69,30.5,-71,42.7,-64.2Z" transform="translate(100 100)" />
      </svg>
    </div>
  );
};
