// app/components/LoadingSpinner.tsx
import React from "react";

interface LoadingSpinnerProps {
  size?: "small" | "medium" | "large";
  text?: string;
  fullScreen?: boolean;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = "medium",
  text = "Loading...",
  fullScreen = false,
}) => {
  const sizeClasses = {
    small: "w-6 h-6",
    medium: "w-8 h-8",
    large: "w-12 h-12",
  };

  const containerClasses = fullScreen
    ? "fixed inset-0 bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50"
    : "flex items-center justify-center p-8";

  return (
    <div className={containerClasses}>
      <div className="text-center">
        <div
          className={`${sizeClasses[size]} border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mx-auto`}
        ></div>
        {text && <p className="text-white mt-3 text-sm font-medium">{text}</p>}
      </div>
    </div>
  );
};

export default LoadingSpinner;
