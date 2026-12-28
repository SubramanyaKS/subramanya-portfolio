import React from 'react';

const IconContainer = ({ containerClass, href, Icon, className, label }) => {
  return (
    <div className={`${containerClass} shad rounded-full flex items-center justify-center`}>
      <a
        aria-label={label}
        href={href}
        target="_blank"
        className={className}
        rel="noopener noreferrer"
      >
        <Icon size={20} />
      </a>
    </div>
  );
};

export default IconContainer;
