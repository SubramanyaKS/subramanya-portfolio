import React from 'react';
import IconContainer from "../components/IconContainer";
import { socialIcon } from '../data/data';

function SocialMediaIcons() {
  const activeIcons = socialIcon.filter((data) => Boolean(data.href && data.href.trim()));

  return (
    <div className="d-flex flex-wrap">
      {activeIcons.map((data) => (
        <div key={data.id}>
          <IconContainer
            containerClass={'icon-container'}
            href={data.href}
            className={data.className}
            Icon={data.icon}
            label={data.label}
          />
        </div>
      ))}
    </div>
  );
}

export default SocialMediaIcons;
