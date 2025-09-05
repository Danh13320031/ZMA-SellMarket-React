// ** ZMP UI
import { Button, Icon, Page, Text } from "zmp-ui";

// ** Styles
import "./error.scss";

NotFound.propTypes = {};

function NotFound(props) {
  return (
    <Page className="not-found" id="not-found">
      <Text size="large" className="not-found-title">
        404 - Not Found
      </Text>
      <Text size="normal" className="not-found-text">
        (Không tìm thấy trang này)
      </Text>
      <Button
        size="large"
        onClick={() => history.back()}
        className="not-found-button"
      >
        <Icon icon="zi-arrow-left" />
        Quay lai
      </Button>
    </Page>
  );
}

export default NotFound;
