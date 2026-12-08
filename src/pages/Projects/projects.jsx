import React from 'react';
import Slider from "react-slick";
import './projects.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { MdTravelExplore } from "react-icons/md";
import { SiNetflix } from "react-icons/si"; 
import { FiShoppingBag } from "react-icons/fi"; 
import { HiLightBulb } from "react-icons/hi";
import { HiShoppingCart } from "react-icons/hi";
import { HiBookOpen } from "react-icons/hi";
import { IoFastFood } from "react-icons/io5";
import { HiOutlineSparkles, HiHeart } from "react-icons/hi";
function Projects() {
    const projects = [
        // {
        //     title: 'GPS Tracking Web Application',
        //     technologies: 'React.js, Express.js and MongoDB',
        //     description: 'The GPS Tracking Web Application is designed to offer users seamless access to real-time bus tracking, reliable navigation, and a high-UI experience. With the Get Directions to My Bus page, users can locate the closest bus in real-time and receive accurate ETAs, while the Live Tracking feature keeps them informed of the buses exact location and route progression. the Home Page consists of featured notifications, and quick-access links, ensuring users can effortlessly navigate and make use of all application features.',
        //     logo: <IoLocationSharp />,
        //     backgroundImage: 'path_to_sample_image',
        //     link: ''
        // },
        {
        title: 'Multi-Agent AI Research Assistant',
        technologies: 'Python, FastAPI, LangGraph, LangChain, ChromaDB, SQLite, Tavily, Groq',
        description: 'An AI research assistant that uses multiple agents to plan research, retrieve and evaluate web content, perform semantic search, and generate structured reports.',
        logo: <HiOutlineSparkles />,
        backgroundImage: 'path_to_sample_image',
        link: 'https://drive.google.com/file/d/15D-cFavPN_VMIzYnFwA-84vXLZYeNu_r/view?usp=sharing'
    },
    {
        title: 'Mental Health Journal Analyzer',
        technologies: 'React Native, Node.js, Express.js, FastAPI, MongoDB, NLP',
        description: 'A cross-platform journaling application that analyzes journal entries using NLP to detect emotions and provide confidence-based insights.',
        logo: <HiHeart />,
        backgroundImage: 'path_to_sample_image',
        link: 'https://bit.ly/49QFX0G'
    },
        {
            title: 'Travel Tale Website',
            technologies: 'HTML5, CSS and JS',
            description: 'A tourism website for France lets users explore popular destinations, find routes, and book tickets for transportation and attractions.',
            logo: <MdTravelExplore />,
            backgroundImage: 'path_to_sample_image',
            link: 'https://the-travel-tale.vercel.app/'
        },
        {
            title: 'Netflix-Clone',
            technologies: 'React.js and UI',
            description: 'A clean Netflix clone built with React, featuring a static header, hero section, and organized display of movie and TV show thumbnails.',
            logo: <SiNetflix />,
            backgroundImage: 'path_to_sample_image',
            link: 'https://netflix-clone-cyan-mu.vercel.app/'
        },
        {
            title: 'AltLights Page',
            technologies: 'HTML5, CSS, JS ',
            description: 'Developed the AltLights homepage using HTML, CSS, and JavaScript, focusing on responsive design and interactive features. Implemented dynamic galleries, hover effects, and a clean layout to enhance user experience across all devices.',
            logo: <HiLightBulb />,
            backgroundImage: 'path_to_sample_image',
            link: 'https://altlights.vercel.app/'
        },
        {
            title: 'Shop Ease',
            technologies: 'React js and Javascript',
            description: 'A React-based shopping website where users can search for products, add items to the cart, and remove them as needed.',
            logo: <FiShoppingBag />,
            backgroundImage: 'path_to_sample_image',
            link: 'https://shop-ease-weld-eight.vercel.app/'
        },
        {
            title: 'Celestial Navigator UI',
            technologies: 'Figma',
            description: ' A Figma-based visually stunning and fully interactive solar system UI.',
            logo: <MdTravelExplore />,
            backgroundImage: 'path_to_sample_image',
            link: 'https://www.figma.com/proto/a7mhJK9BiSInPrHvkq72ti/Untitled?node-id=1-21&starting-point-node-id=1%3A2'
        },
        {
            title: 'SkillQuest',
            technologies: 'React Native, Node.js,Expressjs and GEMINI API',
            description: 'A ReactNative-based cross-platform mobile app for AI-driven mentorship and learning.',
            logo: <HiBookOpen />,
            backgroundImage: 'path_to_sample_image',
            link: 'https://drive.google.com/file/d/1a_8GMsTY6rFJp4ONUqZ37XKg2tX8hVaW/view'
        },
        {
            title: 'Grabber',
            technologies: 'Figma',
            description: 'Designed and prototyped a comprehensive, intuitive grocery app UI in Figma, featuring visually appealing interfaces and streamlined navigation.',
            logo: <HiShoppingCart />,
            backgroundImage: 'path_to_sample_image',
            link: 'https://drive.google.com/file/d/1LIMXS3fe21MTmWjWuoFhpFhG4YYfXboG/view?usp=sharing '
        },
        {
            title: 'YumMate',
            technologies: 'React Native, Node.js,Expressjs and GEMINI API',
            description: 'YumMate is a mobile app that uses an chatbot to help users find recipes. It suggests dishes based on ingredients they have, provides instructions, and lets them save their favorite recipes.',
            logo: <IoFastFood />,
            backgroundImage: 'path_to_sample_image',
            link: 'https://drive.google.com/file/d/1hKvxMvjdhzS6zFRmMDjEBobEiqY_8slw/view?usp=sharing '
        },
    ];

    const CustomPrevArrow = ({ onClick }) => (
        <div className="custom-arrow custom-prev" onClick={onClick}>
            &#10094;
        </div>
    );

    const CustomNextArrow = ({ onClick }) => (
        <div className="custom-arrow custom-next" onClick={onClick}>
            &#10095;
        </div>
    );

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        initialSlide: 0,
        arrows: true,
        autoplay : true,
        autplaySpped : 2500,
        pauseOnHover: true,
        swipeToSlide: true,
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ]
    };

    return (
        <div id='Projects' className='projects'>
            <div className="ptitle"><span>Projects</span></div>
            <div className="slider-container">
                <Slider {...settings}>
                    {projects.map((project, index) => (
                        <div key={index} className="project-card" style={{ backgroundImage: `url(${project.backgroundImage})` }}>
                            <div className="project-info">
                                <div className="project-logo">
                                    {project.logo}
                                </div>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-tech">{project.technologies}</p>
                                <p className="project-description">{project.description}</p>
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="neon-button">
                                    View Project
                                </a>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    );
}

export default Projects;
