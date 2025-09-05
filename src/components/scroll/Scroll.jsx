import { Button, Icon } from "zmp-ui";
import "./scroll.scss";

function Scroll(props) {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="scroll" id="scroll">
      <Button
        icon={<Icon icon="zi-chevron-double-up" />}
        className="scroll-button"
        onClick={handleScrollToTop}
      ></Button>
    </div>
  );
}

export default Scroll;
