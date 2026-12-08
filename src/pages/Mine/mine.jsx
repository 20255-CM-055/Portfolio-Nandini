
// import React from 'react';
// import './mine.css';
// // import bgg from "../../assets/bgg.png"; 
// import nandu from "../../assets/nandu.png";
// // import imageee from "../../assets/imageee.png";
// import imageee2 from "../../assets/imageee2.png";
// import { Typewriter } from 'react-simple-typewriter';
// import { FaLinkedinIn } from "react-icons/fa";
// import { FaGithub } from "react-icons/fa";
// import { MdEmail } from "react-icons/md";
// import CV from "../Mine/Resume.pdf";


// function Mine() {
//     const dt = ["Full Stack Developer","Mobile App Developer", "Website Designer","UI/UX Designer"];
    
//     return (
//         <div className="mine" id='Bio'>
//             <div className="empty"></div>
//             <div className="mtitle">My <span>Portfolio</span></div>
//             <div className="mbody">
//                 <div className="mtext">
//                     <p className='mp1'>Hey there !!</p>
//                     <p className='mp2'>I am :</p>
//                     <p className='mp3'>Nandini Satya</p>
//                     <div className="dynamic">
//                         I am a <Typewriter
//                             words={dt}
//                             loop={true}
//                             cursor
//                             cursorStyle="|"
//                             typeSpeed={70}
//                             deleteSpeed={15}
//                             delaySpeed={1500}
//                         />
//                     </div>
//                     <p className='mp4'>I am a proficient Full Stack Developer with expertise in HTML5, CSS, JavaScript, React.js, Express.js, and MongoDB. I also have a strong foundation in C++ and Java, leveraging my skills to create robust and responsive solutions.</p>
//                     <div className="micons">
//                         <div className="mpure-icons">
//                             <a href="https://www.linkedin.com/in/nandini-satya-tallapudi-64b16b288/" target='_blank'><FaLinkedinIn style={{ cursor: 'pointer', zIndex: '2' }} /></a>
//                             <a href="https://github.com/20255-CM-055/Tallapudi-Nandini-Satya" target='_blank'><FaGithub style={{ cursor: 'pointer', zIndex: '2' }} /></a>
//                             <a href="mailto:nandini.satyaa@gmail.com" target='_blank'><MdEmail style={{ cursor: 'pointer', zIndex: '2' }} /></a>
//                         </div>
//                         <div className="mgs">
//                             <div className="gs">
//                                 <a href={CV} download>
//                                     Resume
//                                 </a>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//                 <div className="mpic">
//                     <div className="pic">
//                         <img src={imageee2} alt="Nandini" />
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default Mine;




import React from 'react';
import './mine.css';

import imageee2 from "../../assets/imageee2.png";
import { Typewriter } from 'react-simple-typewriter';
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import CV from "../Mine/Resume.pdf";

function Mine() {

    const dt = [
        "Full Stack Developer",
        "AI Application Developer",
        "Backend Developer",
        "Mobile App Developer"
    ];

    return (
        <div className="mine" id='Bio'>

            <div className="empty"></div>

            <div className="mtitle">
                My <span>Portfolio</span>
            </div>

            <div className="mbody">

                <div className="mtext">

                    <p className='mp1'>Hey there !!</p>

                    <p className='mp2'>I am :</p>

                    <p className='mp3'>Nandini Satya</p>

                    <div className="dynamic">
                        I am a <Typewriter
                            words={dt}
                            loop={true}
                            cursor
                            cursorStyle="|"
                            typeSpeed={70}
                            deleteSpeed={15}
                            delaySpeed={1500}
                        />
                    </div>

                    <p className='mp4'>
                        Computer Science graduate with hands-on experience in full-stack and AI application development. Skilled in Python, JavaScript, React.js, Node.js, and FastAPI, with knowledge of LangChain, LangGraph, RAG, and LLMs. Passionate about building scalable applications and exploring emerging technologies.
                    </p>

                    <div className="micons">

                        <div className="mpure-icons">

                            <a
                                href="https://www.linkedin.com/in/nandini-satya-tallapudi-64b16b288/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedinIn />
                            </a>

                            <a
                                href="https://github.com/20255-CM-055/Tallapudi-Nandini-Satya"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                            >
                                <FaGithub />
                            </a>

                            <a
                                href="mailto:nandini.satyaa@gmail.com"
                                aria-label="Email"
                            >
                                <MdEmail />
                            </a>

                        </div>

                        <div className="mgs">

                            <div className="gs">
                                <a href={CV} download>
                                    Resume
                                </a>
                            </div>

                        </div>

                    </div>

                </div>

                <div className="mpic">

                    <div className="pic">
                        <img src={imageee2} alt="Nandini" />
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Mine;
