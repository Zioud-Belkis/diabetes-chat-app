import React from "react";
import "./Frame.css"; // استدعاء CSS

const Frame = ({ children }) => {
  return <div className="frame">{children}</div>;
};

export default Frame;