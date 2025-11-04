// src/pages/ComponentsGallery/components/BouncingLoader.jsx
const BouncingLoader = () => {
  return (
    <div className="flex space-x-2 justify-center items-center">
      <span className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></span>
      <span className="w-3 h-3 bg-green-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
      <span className="w-3 h-3 bg-purple-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
    </div>
  );
};

export default BouncingLoader;
