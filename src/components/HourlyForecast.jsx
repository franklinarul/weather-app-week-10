import React, { useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import img from '../images/img.png';
const HourlyForecast = ({ hourlyData }) => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
  };

  return (
    <div className="mt-6 relative">
      <div
        ref={scrollRef}
        className="flex gap-2 sm:gap-4 mx-2 sm:mx-4 py-2 overflow-x-auto scrollbar-hide"
        style={{ scrollBehavior: 'smooth' }}
      >
        {hourlyData.map((hour, index) => (
          <div
            key={index}
            className="flex flex-col items-center shadow-lg bg-sky-200 py-2 rounded px-2 sm:px-4 min-w-[60px] sm:min-w-[80px]"
          >
            <p className="text-xs sm:text-sm">{new Date(hour.time).getHours()}:00</p>
            <img
              src={img}
              alt="weather icon"
              className="w-8 sm:w-10 mx-auto"
            />
            <p className="text-xs sm:text-sm">{hour.temp_c}°C</p>
          </div>
        ))}
      </div>

      {/* Scroll Buttons */}
      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 bg-green-500 text-white transform -translate-y-1/2 rounded-full 
        w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:cursor-pointer"
      >
        <FaChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
      </button>

      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 bg-green-500 text-white transform -translate-y-1/2 rounded-full 
        w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:cursor-pointer"
      >
        <FaChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
      </button>
    </div>
  );
};

export default HourlyForecast;
