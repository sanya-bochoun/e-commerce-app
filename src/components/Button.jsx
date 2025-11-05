import React from "react";
import "./Button.css";

const Button = ({ 
  children, 
  onClick, 
  variant = "primary", 
  className = "", 
  disabled = false,
  type = "button",
  ...props 
}) => {
  const buttonClasses = `button button--${variant} ${className}`.trim();

  return (
    <button
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

