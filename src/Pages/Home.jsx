import React, { useEffect, useRef, useState } from 'react'
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { IoMusicalNotesSharp, IoLogoFacebook, IoLogoTwitter } from "react-icons/io5";

import { IoIosArrowDropleftCircle, IoIosArrowDroprightCircle, IoLogoInstagram } from "react-icons/io";

import { GrFormNext, GrFormPrevious } from "react-icons/gr";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

import 'swiper/css';
function Home() {
    const [sliderContent, setSliderContent] = useState([
        { id: 1, icon: <TfiHeadphoneAlt size={60} />, content: "Card 1 Content", bg: 'hue-rotate-[240deg]' },
        { id: 2, icon: <IoMusicalNotesSharp size={60} />, content: "Card 2 Content", bg: 'hue-rotate-[320deg]' },
        { id: 3, icon: <IoLogoInstagram size={60} />, content: "Card 3 Content", bg: 'hue-rotate-[150deg]' },
        { id: 4, icon: <IoLogoFacebook size={60} />, content: "Card 4 Content", bg: 'hue-rotate-[360deg]' },
        { id: 5, icon: <IoLogoTwitter size={60} />, content: "Card 5 Content", bg: 'hue-rotate-[80deg]' },
        { id: 6, icon: <IoLogoInstagram size={60} />, content: "Card 6 Content", bg: 'hue-rotate-[300deg]' },
    ])
    const [active, setActive] = useState(0)
    const swiperRef = useRef()
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    const handleSlideClick = (i) => {
        if (swiperRef.current) {
            swiperRef.current.slideToLoop(i)
        }
    }

    return (
        <div className="p-7 h-screen bg-blue-950 text-white flex items-center justify-center">
            <div className="max-w-svw md:max-w-3xl">
                <Swiper
                    ref={swiperRef}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                            spaceBetween: 0,
                        },
                        640: {
                            slidesPerView: 3,
                            spaceBetween: -50,
                        },
                        768: {
                            slidesPerView: 3,
                            spaceBetween: -50,
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: -50,
                        },
                    }}
                    onSlideChange={(swiper) => {
                        setActive(swiper.realIndex)
                    }}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper
                    }}
                    loop={true}
                    centeredSlides={true}
                    onBeforeInit={(swiper) => {
                        swiper.params.navigation.prevEl = prevRef.current;
                        swiper.params.navigation.nextEl = nextRef.current;
                    }}
                    navigation={{
                        prevEl: prevRef.current,
                        nextEl: nextRef.current,
                    }}
                    modules={[Navigation]}
                    className={`relative py-10!`}
                >
                    {sliderContent.map((slide, i) => (
                        <SwiperSlide
                            onClick={() => handleSlideClick(i)}
                            key={slide.id} className={`${active === i ? 'z-100' : 'z-50'}`}
                        >
                            <div className={`h-96 flex justify-center items-center`}>
                                <div className={`card ${active === i && 'card-active'} to-red-600 border-red-600 ${slide.bg}`}>
                                    <div className='flex-col flex items-center gap-5 justify-start'>
                                        {slide.icon}
                                        <h2>
                                            {slide.content}
                                        </h2>
                                        <button>Read more</button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}


                    <button
                        ref={prevRef}
                        className="custom-prev group cursor-pointer z-30 absolute right-[50%] bottom-0 w-10 h-10 flex items-center justify-center transition"
                    >
                        <IoIosArrowDropleftCircle className=' group-hover:fill-text-secondary group-disabled:opacity-70' size={24} />
                    </button>
                    <button
                        ref={nextRef}
                        className="custom-next group cursor-pointer z-30 absolute left-[50%] bottom-0 w-10 h-10 flex items-center justify-cente transition"
                    >
                        <IoIosArrowDroprightCircle className=' group-hover:fill-text-secondary group-disabled:opacity-70' size={24} />
                    </button>
                </Swiper>
            </div>
        </div>
    )
}

export default Home