//restrict. eg. when cta is chosen src prop is not passed
type Without<T, U> = {
  [P in Exclude<keyof T, keyof U>]?: never;
};

type XOR<T, U> = (T & Without<U, T>) | (U & Without<T, U>);

//prettify this
export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};
export type BannerComponentProps = {
  mode: "square" | "rectangle";
  carouselOnMobile: boolean;
  items: BannerProp[];
};
//image and cta props
export type imageProps = {
  aspectRatio: "square" | "rectangle";
  src: string;
  link: string;
  className?: string;
};
export type ctaProps = {
  title: string;
  button: string;
  link: string;
  className?: string;
  color: string;
};
export type BannerProp = Prettify<
  XOR<
    {
      type: "image";
      aspectRatio: "square" | "rectangle";
      src: string;
      link: string;
      className?: string;
    },
    {
      type: "cta";
      title: string;
      button: string;
      link: string;
      className?: string;
      color: string;
    }
  >
>;
