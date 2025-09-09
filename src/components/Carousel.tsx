import { useState } from "react";
import type { BannerProp, imageProps } from "../type";
import Image from "./Image";

const Carousel = ({ items }: { items: BannerProp[] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = items[activeIndex] as imageProps;

  return (
    <div className="w-full flex-col flex gap-2">
      <Image
        link={activeItem.link}
        src={activeItem.src}
        aspectRatio={activeItem.aspectRatio}
      />
      <div className="w-full CAROUSEL_WIDTH items-center flex nowrap overflow-x-auto gap-2">
        {items.map((image, i) => {
          return (
            <button
              key={i * 2}
              className="h-[90px] w-[90px] shrink-0 cursor-pointer"
              onClick={() => {
                setActiveIndex(i);
              }}
            >
              <img
                className=" object-cover w-full h-full"
                key={i * 2}
                src={image.src}
                alt="images"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Carousel;
