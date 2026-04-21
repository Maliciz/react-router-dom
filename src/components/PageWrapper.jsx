import React from 'react';

const PageWrapper = ({ children }) => {
  return (
    <div className="page-container fade-in">
      {children}
    </div>
  );
};

export default PageWrapper;
