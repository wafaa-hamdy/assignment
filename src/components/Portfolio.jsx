import { useState } from 'react';
import img2 from '../../src/assets/images/img2.png';
import img3 from '../../src/assets/images/img3.png';
import img4 from '../../src/assets/images/img4.png';

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="container mx-auto px-4 py-16 pt-28 font-serif">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">PORTFOLIO COMPONENT</h2>
        <div className="flex items-center justify-center gap-4">
          <div className="h-1 w-44 bg-black"></div>
          <div className="text-2xl ">★</div>
          <div className="h-1 w-44 bg-black"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[img2, img3, img4, img2, img3, img4].map((img, index) => (
          <div
            key={index}
            className="group relative rounded-lg overflow-hidden cursor-pointer bg-emerald-500 aspect-square"
            onClick={() => setSelectedImage(img)}
          >
            <img
              src={img}
              alt={`Portfolio item ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-emerald-500/80 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 flex items-center justify-center">
              <div className="text-white text-6xl">+</div>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
  <div
    className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-80"
    onClick={() => setSelectedImage(null)}
  >
    <div
      className="relative max-w-2xl w-full p-4 transform transition-transform duration-300 ease-out animate-[slideDown_0.3s_ease-out]"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={() => setSelectedImage(null)}
        className="absolute -top-4 right-4 text-white text-4xl  transition-colors"
      >
        ×
      </button>
      <img
        src={selectedImage}
        alt="Selected portfolio item"
        className="max-h-[70vh] w-auto object-contain mx-auto rounded-lg"
      />
    </div>
  </div>
)}

    </div>
  );
};

export default Portfolio;
