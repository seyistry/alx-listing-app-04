import React from "react";

const Button = ({ type, onClick, disabled, className, label }) => {
  switch (type) {
    case "primary":
      return (
        <button
          onClick={onClick}
          disabled={disabled}
          className={`btn bg-primary text-white rounded-50 px-[11px] py-[6px] ${className}`}
        >
          {label}
        </button>
      );
    case "secondary":
      return (
        <button
          type="submit"
          onClick={onClick}
          disabled={disabled}
          className={`btn bg-secondary text-white rounded-50 px-[11px] py-[6px] ${className}`}
        >
          {label}
        </button>
      );
    case "tertiary":
      return (
        <button
          type="submit"
          onClick={onClick}
          disabled={disabled}
          className={`btn bg-white text-black rounded-50 px-[11px] py-[6px] border-1 border-[#ECECEC] ${className}`}
        >
          {label}
        </button>
      );
  }
};

export default Button;
