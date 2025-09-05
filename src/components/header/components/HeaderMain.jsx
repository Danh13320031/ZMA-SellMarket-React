import PropTypes from "prop-types";
import { useState } from "react";
import { Box, Button, Grid, Icon, Input, Text, useNavigate } from "zmp-ui";

HeaderMain.propTypes = {
  handleDisplaySidebar: PropTypes.func,
};

function HeaderMain(props) {
  const { handleDisplaySidebar = null } = props;
  const { Search } = Input;
  const navigate = useNavigate();
  const [displaySearch, setDisplaySearch] = useState(false);

  return (
    <div className="header-main" id="header-main">
      <Box className={displaySearch ? "header-search active" : "header-search"}>
        <Search
          helperText="Helper text"
          label="Label"
          className="header-search-input"
        />
      </Box>
      <Grid columnCount={3} columnSpace="1rem" rowSpace="1rem">
        <Box className="header-main-menu">
          <Button
            icon={<Icon icon="zi-list-1" />}
            className="header-main-menu-icon"
            onClick={() => handleDisplaySidebar(true)}
          ></Button>
        </Box>
        <Box className="header-main-logo-box">
          <img
            src="/src/static/images/logo.png"
            alt=""
            width={"100px"}
            loading="lazy"
            className="header-main-logo"
            onClick={() => navigate("/")}
          />
          <Box className="header-main-logo-text">
            <Text.Title className="header-main-logo-title">
              SellMarket
            </Text.Title>
            <Text className="header-main-logo-subtitle">Online Shop</Text>
          </Box>
        </Box>
        <Box className="header-main-search">
          <Button
            icon={<Icon icon="zi-search" />}
            className="header-main-search-icon"
            onClick={() => setDisplaySearch(!displaySearch)}
          ></Button>
        </Box>
      </Grid>
    </div>
  );
}

export default HeaderMain;
