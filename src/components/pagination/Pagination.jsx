import PropTypes from "prop-types";
import { Box, Button, Icon } from "zmp-ui";
import "./pagination.scss";

Pagination.propTypes = {
  totalPage: PropTypes.number,
  currentPage: PropTypes.number,
  handlePageChange: PropTypes.func,
};

function Pagination(props) {
  const { totalPage = 0, currentPage = 1, handlePageChange = null } = props;

  const handlePrevPage = () => {
    if (currentPage > 1) handlePageChange(currentPage - 1);
  };

  const hanldeNextPage = () => {
    if (currentPage < totalPage) handlePageChange(currentPage + 1);
  };

  return (
    <Box className="pagination" id="pagination">
      <ul className="pagination-list">
        <li className="pagination-item prev-item">
          <Button
            variant="secondary"
            icon={<Icon icon="zi-chevron-left" />}
            className="pagination-item-button prev-item-button"
            onClick={handlePrevPage}
          ></Button>
        </li>
        {Array.from({ length: totalPage }, (_, index) => (
          <li className="pagination-item" key={index}>
            <button
              variant="secondary"
              className="pagination-item-button pagination-item-button-active"
              onClick={() => handlePageChange(index + 1)}
            >
              {index + 1}
            </button>
          </li>
        ))}
        <li className="pagination-item next-item">
          <Button
            variant="secondary"
            icon={<Icon icon="zi-chevron-right" />}
            className="pagination-item-button next-item-button"
            onClick={hanldeNextPage}
          >
            1
          </Button>
        </li>
      </ul>
    </Box>
  );
}

export default Pagination;
