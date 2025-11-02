// app/components/PageLoader.tsx
import React from "react";
import LoadingSpinner from "./LoadingSpinner";

interface PageLoaderProps {
  message?: string;
}

const PageLoader: React.FC<PageLoaderProps> = ({
  message = "Loading page...",
}) => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <LoadingSpinner size="large" text={message} />
    </div>
  );
};

export default PageLoader;
