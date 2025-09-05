import React from "react";
import PropTypes from "prop-types";
import "./section-title.scss";

SectionTitle.propTypes = {
  title: PropTypes.string,
  classSection: PropTypes.string,
};

function SectionTitle(props) {
  const { title = "", classSection = "" } = props;

  return (
    <div className="section-title" id="section-title">
      <h3 className={`section-title-text ${classSection}`}>{title}</h3>
      <hr className="section-title-line" />
    </div>
  );
}

export default SectionTitle;
