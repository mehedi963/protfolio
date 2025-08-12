import React from 'react';
import Designation from './Designation';
import SocialSection from './SocialSection';
import AboutMe from './AboutMe';

const Home = () => {
    return (
        <div>
           <Designation></Designation>
           <section className=''>
            <AboutMe></AboutMe>
           </section>
           <section>
            <SocialSection></SocialSection>
           </section>
        </div>
    );
};

export default Home;