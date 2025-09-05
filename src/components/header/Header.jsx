import { useState } from "react";
import HeaderMain from "./components/HeaderMain";
import HeaderNav from "./components/HeaderNav";
import Sidebar from "./components/Sidebar";
import "./header.scss";

Header.propTypes = {};

function Header(props) {
  const [displaySidebar, setDisplaySidebar] = useState(false);
  const handleDisplaySidebar = (state) => {
    setDisplaySidebar(state);
  };

  return (
    <header className="header" id="header">
      <HeaderNav />
      <HeaderMain
        handleDisplaySidebar={(state) => handleDisplaySidebar(state)}
      />
      <Sidebar
        displaySidebar={displaySidebar}
        handleDisplaySidebar={(state) => handleDisplaySidebar(state)}
      />
    </header>
  );
}

export default Header;
