import React from 'react';
import IconContainer from "../components/IconContainer";
import { socialIcon } from '../data/data';

function SocialMediaIcons() {
  const activeIcons = socialIcon.filter((data) => Boolean(data.href && data.href.trim()));

  return (
    <div className="flex flex-wrap items-center gap-1">
      {activeIcons.map((data) => (
        <div key={data.id}>
          <IconContainer
            containerClass="icon-container"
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
