import "./App.css";
import BannerComponent from "./components/BannerComponent";

function App() {
  return (
    <div className="flex flex-col gap-5 items-center">
      <BannerComponent
        mode="square"
        carouselOnMobile={false}
        items={[
          {
            type: "image",
            aspectRatio: "square",
            src: "https://picsum.photos/700",
            link: "https://example.com/link1",
          },
          {
            type: "cta",
            title: "CTA Title",
            button: "CTA Button",
            link: "https://example.com/link2",
            color: "#d0f0b5",
          },
          {
            type: "image",
            aspectRatio: "square",
            src: "https://picsum.photos/900",
            link: "https://example.com/link3",
          },
        ]}
      />
      <BannerComponent
        mode="square"
        carouselOnMobile={true}
        items={[
          {
            type: "cta",
            title: "CTA Title",
            button: "CTA Button",
            link: "https://example.com/link4",
            color: "#B8EEFD",
          },
          {
            type: "image",
            aspectRatio: "square",
            src: "https://picsum.photos/700",
            link: "https://example.com/link2",
          },

          {
            type: "image",
            aspectRatio: "square",
            src: "https://picsum.photos/400",
            link: "https://example.com/link3",
          },

          {
            type: "image",
            aspectRatio: "square",
            src: "https://picsum.photos/200",
            link: "https://example.com/link3",
          },
          {
            type: "image",
            aspectRatio: "square",
            src: "https://picsum.photos/100",
            link: "https://example.com/link4",
          },
          {
            type: "image",
            aspectRatio: "square",
            src: "https://picsum.photos/300",
            link: "https://example.com/link5",
          },
        ]}
      />
      <BannerComponent
        mode="rectangle"
        carouselOnMobile={false}
        items={[
          {
            type: "image",
            aspectRatio: "rectangle",
            src: "https://picsum.photos/3200/400",
            link: "https://example.com/link1",
          },
          {
            type: "image",
            aspectRatio: "square",
            src: "https://picsum.photos/400",
            link: "https://example.com/link1",
          },
          {
            type: "cta",
            title: "CTA Title",
            button: "CTA Button",
            link: "https://example.com/link1",
            color: "green",
          },
        ]}
      />
    </div>
  );
}

export default App;
