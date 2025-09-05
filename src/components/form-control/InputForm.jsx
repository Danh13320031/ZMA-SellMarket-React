import React from "react";
import PropTypes from "prop-types";
import { Box, Button, Icon, Text } from "zmp-ui";
import { ExclamationCircle } from "react-bootstrap-icons";

InputForm.propTypes = {
  classFormType: PropTypes.string,
  classInput: PropTypes.string.isRequired,
  title: PropTypes.string,
  name: PropTypes.string.isRequired,
  accept: PropTypes.string,
  type: PropTypes.string.isRequired,
  defaultValue: PropTypes.string,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  register: PropTypes.func.isRequired,
  errors: PropTypes.object.isRequired,
  icon1: PropTypes.element,
  icon2: PropTypes.element,
  displayPassword: PropTypes.bool,
  setDisplayPassword: PropTypes.func,
  onChange: PropTypes.func,
};

function InputForm(props) {
  const {
    classFormType = "",
    classInput = "",
    title = "",
    name = "",
    accept = "",
    type = "text",
    defaultValue = "",
    label = "",
    placeholder = "",
    register = () => {},
    errors = {},
    icon1 = null,
    icon2 = null,
    displayPassword = false,
    setDisplayPassword = () => {},
    onChange = () => {},
  } = props;

  return (
    <Box className={`${classFormType}-form-box form-box-${classInput}`}>
      <Box
        title={title}
        className={
          errors[name] ? `form-box-input error-${classInput}` : `form-box-input`
        }
      >
        <input
          {...register(name, { required: true })}
          type={displayPassword ? "text" : type}
          name={name}
          accept={accept}
          defaultValue={defaultValue}
          label={label}
          placeholder={placeholder}
          className={`form-input-text form-input-${classInput}`}
          onChange={(e) => onChange(e)}
        />
        {icon2 ? (
          <>
            {displayPassword ? (
              <Button
                type="button"
                icon={icon2}
                className={`form-input-icon icon-${classInput}`}
                onClick={() => setDisplayPassword(!displayPassword)}
              ></Button>
            ) : (
              <Button
                type="button"
                icon={icon1}
                className={`form-input-icon icon-${classInput}`}
                onClick={() => setDisplayPassword(!displayPassword)}
              ></Button>
            )}
          </>
        ) : (
          <Button
            type="button"
            icon={icon1}
            className={`form-input-icon icon-${classInput}`}
          ></Button>
        )}
      </Box>
      {errors[name] && (
        <Text className={`form-input-error error-${classInput}`}>
          <ExclamationCircle size={20} />
          {errors[name].message}
        </Text>
      )}
    </Box>
  );
}

export default InputForm;
