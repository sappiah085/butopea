import type { imageProps } from "../type";

const Image = (props: imageProps) => {
  return (
    <a href={props.link}>
      <img
        className={`image_size object-cover ${props.className ?? ""}`}
        src={props.src}
        alt="image of something"
      />
    </a>
  );
};

export default Image;
