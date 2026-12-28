import React from "react";

const Heading = ({ title }) => {
  return (
    <div className="modern-section-heading text-center mb-10">
      <h1 className="section-heading-title">
        <span className="heading-bracket">&lt;</span>
        <span className="heading-text">{title.trim()}</span>
        <span className="heading-bracket">/&gt;</span>
      </h1>
      <div className="heading-underline" />
    </div>
  );
};

export default Heading;
