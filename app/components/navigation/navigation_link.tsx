'use client'

import SectionLink from '../shared/sectionLink';

type LinkProps = {
    link: string;
    name: string;
    isSelected?: boolean;
    onClick?: () => void;
};

export default function NavigationLink({ link, name, isSelected, onClick }:LinkProps)  {
    
  //TODO: add active state based on scroll position over section
    return (
              <SectionLink section={link} className={`nav-link ${(isSelected) ? "nav-link-active" : ""}`} onClick={onClick}
                aria-current={isSelected ? 'location' : undefined}>
                {name}
             </SectionLink>
    )
};
