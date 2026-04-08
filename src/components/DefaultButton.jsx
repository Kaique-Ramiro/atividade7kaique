import React from 'react';

const DefaultButton = ({ children, ...props }) => {
  return (
    <button className="default-button" {...props}>
      {children}
    </button>
  );
};

export default DefaultButton;