import type { BannerProp } from "../type";
import CTA from "./CTA";
import Image from "./Image";

const BannerItem = (props: BannerProp) => {
  if (props.type === "cta") {
    return (
      <CTA
        color={props.color}
        className={props.className}
        title={props.title}
        button={props.button}
        link={props.link}
      />
    );
  }
  return (
    <Image
      className={props.className}
      aspectRatio={props.aspectRatio}
      src={props.src}
      link={props.link}
    />
  );
};
export default BannerItem;
