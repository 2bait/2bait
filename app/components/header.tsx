import React, { FC } from 'react';
import Navigation, { NavigationItem } from './navigation';
import content from '../../src/data/content';
import type { SectionHeading, SectionId } from '../../src/data/content';

// The menu lists every section that has a navLabel, in the order of content.sections.
const navigation: NavigationItem[] = (Object.entries(content.sections) as [SectionId, SectionHeading][])
    .filter(([, heading]) => heading.navLabel)
    .map(([id, heading]) => ({ id, label: heading.navLabel as string }));

const Header: FC = () => {

    return (

        <header className="navbar">
            <Navigation navigation={navigation} />
        </header>
    );
};

export default Header;
