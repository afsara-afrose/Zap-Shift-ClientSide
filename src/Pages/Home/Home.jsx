import React from 'react';
import Banner from './Banner';
import HowItWorks from '../../components/HowItWorks';
import Services from '../../components/Services';

const Home = () => {
    return (
        <div>
            <Banner></Banner>

            <HowItWorks className='mb-10'></HowItWorks>
            <Services className='mb-10'></Services>
        </div>
    );
};

export default Home;