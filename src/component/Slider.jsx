import { useState } from "react";
import img1 from "./../assets/image 1.jpg";
import img2 from "./../assets/image 2.jpg";
import img3 from "./../assets/image 3.jpg";
import img4 from "./../assets/image 4.jpg";
import img5 from "./../assets/image 5.jpg";

const Images = [
  {
    ImgSrc: img1,
    Title: "Stranger",
  },
  {
    ImgSrc: img2,
    Title: "Stranger",
  },
  {
    ImgSrc: img3,
    Title: "Stranger",
  },
  {
    ImgSrc: img4,
    Title: "Stranger",
  },
  {
    ImgSrc: img5,
    Title: "Stranger",
  },
];

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleRightSide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % Images.length);
  };
  const handleLeftSide = () => {
    setCurrentIndex((prevIndex) => {
      if (prevIndex) {
        return prevIndex - 1;
      }
      return Images.length - 1;
    });
  };

  return (
    <>
      <div className="flex justify-center items-center border-2 h-screen">
        <div className="w-[1000px] h-[600px] shadow-[0_0_40px_rgba(0,0,0,0.7)] rounded-2xl overflow-hidden">
          {/* show the image  */}
          <div
            className="flex transition-transform duration-500"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {Images.map((item, index) => (
              <div
                key={index}
                className="w-[1000px] h-[600px] bg-center bg-cover flex shrink-0 relative"
                style={{
                  backgroundImage: `url(${item.ImgSrc})`,
                }}
              >
                {/* Gradient */}
                <div className="h-full w-full absolute top-0 left-0 bg-linear-to-b from-transparent to-black"></div>
                {/* ------ */}

                {/* image data */}
                {currentIndex == index && (
                  <div className="slideUp absolute left-20 bottom-24 w-[500px]">
                    <h2 className="text-3xl uppercase font-bold text-white text-shadow-[0_0_40px_rgba(0,0,0,0.7)]">
                      {item.Title}
                    </h2>
                    <p className="text-base text-white/90 text-shadow-[0_0_40px_rgba(0,0,0,0.7)]">
                      Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                      Nemo quos iure amet voluptas! Necessitatibus, tempore.
                    </p>
                    <button className="bg-white text-black/80 px-6 py-2 cursor-pointer my-4">
                      Explore <i className="ri-arrow-right-up-line"></i>
                    </button>
                  </div>
                )}
                {/* ---- */}
              </div>
            ))}
          </div>

          {/* arrow button */}
          <button
            className="text-5xl absolute top-1/2 right-20 rounded-full -translate-y-1/2 cursor-pointer hover:scale-110 duration-400
          "
            onClick={handleRightSide}
          >
            <i className="ri-arrow-right-circle-fill"></i>
          </button>
          <button
            className="text-5xl absolute top-1/2 left-20 rounded-full -translate-y-1/2 cursor-pointer hover:scale-110 duration-400
          "
            onClick={handleLeftSide}
          >
            <i className="ri-arrow-left-circle-fill"></i>
          </button>
          {/* ---- */}
        </div>
      </div>
    </>
  );
};

export default Slider;
