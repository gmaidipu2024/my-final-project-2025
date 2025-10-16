import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import banner1 from '../../../assets/banner/banner1.png';
import banner2 from '../../../assets/banner/banner2.png';
import banner3 from '../../../assets/banner/banner3.png';

const Banner = () => {
    return (
        <div>
            <Carousel autoPlay={true} infiniteLoop={true} transitionTime={350} showThumbs={false} >
                 <div>
                    <img src={banner1} />
                    <p className="legend">Page-1</p>
                </div>
                <div>
                    <img src={banner2} />
                    <p className="legend">Page-2</p>
                </div>
                <div>
                    <img src={banner3} />
                    <p className="legend">Page-3</p>
                </div>
            </Carousel>
        </div>
    );
};

export default Banner;