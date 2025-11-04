const RippleCard = () => {
  return (
    <div className="relative w-64 h-64 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl overflow-hidden group cursor-pointer">
      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
      <div className="absolute top-1/2 left-1/2 w-0 h-0 rounded-full bg-white opacity-50 group-hover:w-96 group-hover:h-96 group-hover:-translate-x-48 group-hover:-translate-y-48 transition-all duration-700 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="relative z-10 flex items-center justify-center h-full">
        <h3 className="text-2xl font-bold text-white">Hover for Ripple</h3>
      </div>
    </div>
  );
};

export default RippleCard;