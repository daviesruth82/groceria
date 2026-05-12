import React from "react";
import "./styles/Button.css";

const Button = ({
  text,
  styling,
  className,
  onClick,
  style,
  onMouseEnter,
  onMouseLeave,
}) => {
  return (
    <div>
      <button
        className={`button ${styling} ${className || ""}`}
        onClick={onClick}
        style={style}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        {text}
      </button>
    </div>
  );
};

export default Button;
