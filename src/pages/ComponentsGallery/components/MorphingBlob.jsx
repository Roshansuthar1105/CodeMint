const MorphingBlob = () => {
  return (
    <div className="relative w-64 h-64 overflow-hidden rounded-3xl bg-gradient-to-br from-purple-900 to-blue-900">
      <div className="absolute top-1/2 left-1/2 w-48 h-48 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute w-full h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-3xl opacity-70 animate-pulse"></div>
        <div className="absolute w-full h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-3xl opacity-70 animate-ping"></div>
      </div>
      <div className="relative z-10 flex items-center justify-center h-full">
        <h3 className="text-2xl font-bold text-white">Morphing Blob</h3>
      </div>
    </div>
  );
};

export default MorphingBlob;