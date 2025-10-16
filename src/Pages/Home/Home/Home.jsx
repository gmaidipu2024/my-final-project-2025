import React from 'react';
import Banner from '../Carousel/Banner';
import MainService from '../../../Services/MainService';

const Home = () => {
    return (
        <div className='p-2 ' >
            <Banner></Banner>
            <MainService></MainService>
            <p className='text-blue-700 text-center p-4 text-2xl m-2 '>This is my Final project of programming hero</p>
        </div>
    );
};

export default Home;