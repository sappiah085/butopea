import { useMemo } from "react";
import type { BannerComponentProps } from "../type";
import BannerItem from "./BannerItem";
import Carousel from "./Carousel";
import { useWindowResize } from "./hook";
import { MOBILE_WIDTH } from "./constants";

const BannerComponent = (props: BannerComponentProps) => {
  const windowSize = useWindowResize();
  // get cta for appropriate positioning on small screen
  const cta_Item = useMemo(
    () => props.items.filter((item) => item.type === "cta")[0],
    [props.items],
  );
  // get images for carousel and instances of rectangle for appropriate positioning on small screen
  const images = useMemo(
    () => props.items.filter((item) => item.type !== "cta"),
    [props.items],
  );

  // show when mode is rectangle.
  if (props.mode === "rectangle") {
    return (
      <div className="flex BANNER_CONTAINER mx-auto w-full flex-col md:flex-row relative">
        {images.map((bannerProps, i) => {
          return (
            <BannerItem
              className={`!w-full ${bannerProps.aspectRatio === "square" ? "block md:hidden" : "hidden md:block"}`}
              key={i * 2}
              {...bannerProps}
            />
          );
        })}
        {/*CTA which hovers on rectangular image on large screens and bottom on mobile*/}
        <BannerItem
          {...cta_Item}
          className="WIDTH_HEIGHT_RECT !bg-white/75 md:absolute right-0 top-0"
        />
      </div>
    );
  }

  // for showing Carousel on smaller screen when carousel on mobile is on
  return (
    <div className="BANNER_CONTAINER flex md:flex-wrap mx-auto w-full flex-col md:flex-row relative">
      {/*show normal view when carousel on mobile is false or size is greater than window*/}
      {(windowSize > MOBILE_WIDTH || !props.carouselOnMobile) &&
        props.items.map((bannerProps, i) => {
          return <BannerItem key={i * 2} {...bannerProps} />;
        })}
      {/*show carrousel if window is below mobile size and carrousel is enabled*/}
      {props.carouselOnMobile && windowSize <= MOBILE_WIDTH && (
        <>
          <BannerItem {...cta_Item} />
          <Carousel items={images} />
        </>
      )}
    </div>
  );
};

export default BannerComponent;
