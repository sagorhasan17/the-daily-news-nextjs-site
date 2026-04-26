const CategoryLoading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200">
      <div className="flex flex-col items-center gap-4">
        {/* Spinner with glow effect */}
        <div className="relative">
          <span className="loading loading-spinner loading-lg text-primary"></span>

          {/* Glow effect */}
          <div className="absolute inset-0 blur-xl opacity-30 bg-primary rounded-full"></div>
        </div>

        {/* Loading text */}
        <p className="text-sm text-base-content/70 tracking-wide animate-pulse">
          Loading your experience...
        </p>
      </div>
    </div>
  );
};

export default CategoryLoading;
