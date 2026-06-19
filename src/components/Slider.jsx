import React, { useState, useEffect, useRef } from "react";
import { MdNavigateBefore, MdNavigateNext } from "react-icons/md";

const images = [
  { name: "/slides/image0.webp", alt: "слайд №1" },
  { name: "/slides/image1.webp", alt: "слайд №2" },
  { name: "/slides/image2.webp", alt: "слайд №3" },
  { name: "/slides/image3.webp", alt: "слайд №4" },
];

function Slider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const timerRef = useRef(null);

  // Автопереключение слайдов
  useEffect(() => {
    if (isAutoPlay) {
      timerRef.current = setTimeout(() => {
        goToNextSlide();
      }, 3000);
    }
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [currentIndex, isAutoPlay]);

  const goToNextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const goToPrevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1,
    );
  };

  return (
    <div className="relative w-full flex justify-center my-5">
      <div className="w-full relative h-55 sm:h-65 lg:h-75">
        {images.map((image, index) => (
          <div
            key={index}
            className={`${index === currentIndex ? "opacity-100" : "opacity-0"}
            absolute inset-0 flex justify-center
            rounded-2xl transition-all duration-1000`}
          >
            <img
              src={image.name}
              alt={image.alt}
              className="h-full w-auto rounded-2xl"
              onMouseEnter={() => setIsAutoPlay(false)}
              onMouseLeave={() => setIsAutoPlay(true)}
            />
          </div>
        ))}
        {/* Индикаторы */}
        <div className="absolute w-full left-0 bottom-3 flex justify-center items-center gap-5">
          <div className="slider-nav mr-10" onClick={goToPrevSlide}>
            <MdNavigateBefore size={30}/>
          </div>
          {images.map((_, index) => (
            <div
              key={index}
              className={`${index === currentIndex ? "bg-orange-500 w-5 h-5" : "bg-gray-400 w-3 h-3"} 
              opacity-50 rounded-full border border-white cursor-pointer transition-all duration-300
              hover:opacity-100`}
              onClick={() => setCurrentIndex(index)}
            ></div>
          ))}
          <div className="slider-nav ml-10" onClick={goToNextSlide}>
            <MdNavigateNext size={30}/>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Slider;
