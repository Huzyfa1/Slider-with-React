import "./Slider.css";

function Slide({ image }) {
  return (
    <div className="slide">
      <img src={image} alt="" />
    </div>
  );
}

export default Slide;
