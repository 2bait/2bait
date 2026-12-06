import React, { FC } from 'react';
import Navigation from './navigation';

const Header: FC = () => {

    return (

        <header className="navbar">
            <Navigation navigation={{
                welcome: 'Home',
                about: 'About',
                expertise: 'Expertise',
                skill: 'Skills',
                experience: 'Experience',
                project: 'Projects',
                publication: 'Publications',
                //education: 'Education',
                // portfolio: 'Portfolio',
                //testimonials: 'References',
                contact: 'Contact'

            }} />
        </header>
    );
};

export default Header;
