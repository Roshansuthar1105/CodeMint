// src/pages/ComponentsGallery/components/GlowBorderButton.jsx
const GlowBorderButton = () => {
  return (
    <button className="px-6 py-3 rounded-lg text-white font-semibold bg-black relative overflow-hidden border border-gray-700 hover:border-transparent group">
      <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-600 opacity-0 group-hover:opacity-100 blur-md transition-all duration-500"></span>
      <span className="relative z-10">Glow Border</span>
    </button>
  );
};

export default GlowBorderButton;
