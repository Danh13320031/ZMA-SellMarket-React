import PropTypes from "prop-types";
import { Box, Header } from "zmp-ui";

HeaderNav.propTypes = {
  title: PropTypes.string,
};

function HeaderNav(props) {
  const { title = "" } = props;

  return (
    <Box className="header-nav" id="header-nav">
      <Header title={"Trở về"} className="header-nav-header" />
    </Box>
  );
}

export default HeaderNav;
