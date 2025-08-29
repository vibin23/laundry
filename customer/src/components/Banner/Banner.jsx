import { Carousel } from "react-bootstrap";

import p4 from "../../Images/bg1.jpg";
import p5 from "../../Images/bg2.jpg";
import p6 from "../../Images/bg3.jpg";
import "./banner.css";

export const SliderData = [
  {
    id: 2,
    title: "A best  Laundry Service",
    desc: "Welcome to our Service, where every Clothes are handled with great Care.",
    cover: p5,
  },
  {
    id: 3,
    title: "From our Laundry Service to your Doorstep",
    desc: "At Laundry Service, we believe that good service is the foundation of happiness. Welcome to a place where happiness is served on every service.",
    cover: p6,
  },

  {
    id: 5,
    title: "Fined with love, just for you",
    desc: "Step inside and leave the ordinary behind. Welcome to a world of extraordinary and exceptional Looks",
    cover: p4,
  },
];

const Banner = () => {
  return (
    <Carousel slide={false}>
      {SliderData.map((item) => (
        <Carousel.Item key={item.id}>
          <img className="d-block w-100" src={item.cover} alt={item.title} />
          <Carousel.Caption>
            <h3 className="item-title">{item.title}</h3>
            <p>{item.desc}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

export default Banner;
