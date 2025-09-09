import type { ctaProps } from "../type";
const CTA = (props: ctaProps) => {
  return (
    <div
      style={{ backgroundColor: props.color }}
      className={`md:aspect-square flex flex-col items-center justify-center gap-3 ${props.className ?? "CTA_SIZE"}`}
    >
      <span className="text-2xl">{props.title}</span>
      <a
        href={props.link}
        type="button"
        className="border border-black text-black p-3 w-[150px] text-center"
      >
        {props.button}
      </a>
    </div>
  );
};

export default CTA;
