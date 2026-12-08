import React from 'react';
import './skills.css';

// const Skills = () => {
//     const skills = [
//         {
//             date: "Frontend Development",
//             title: "HTML, CSS, JS and React.Js",
//             description: "Experienced in HTML, CSS, JavaScript, and React.js, with a strong focus on building and deploying responsive, interactive web applications. Proficient in optimizing performance, managing state efficiently, and writing clean, maintainable code. Continuously improving skills in front-end development, UI/UX best practices, and modern frameworks to enhance scalability and user experience.",
//         },
//         {
//             date: "Backend & Database Development",
//             title: "Express.Js, Node.Js, MongoDB",
//             description: "Strong understanding of backend development with hands-on experience in Express.js, Node.js, MongoDB, and Firebase. Developed and deployed multiple projects, enhancing expertise in building scalable, secure, and efficient server architectures. Continuously improving backend skills to optimize performance, database management, and seamless integration with front-end applications.",
//         },
//         {
//             date: "Programming Languages",
//             title: "C++, Java, C",
//             description: "I have a strong grasp of C++, C, and Java, with a deep understanding of Object-Oriented Programming (OOP) and Data Structures & Algorithms (DSA), primarily using C++. Proficient in the C++ Standard Template Library (STL), I excel in implementing efficient algorithms and optimizing data structures. Continuously enhancing my programming expertise, I am eager to tackle complex challenges and expand my knowledge further.",
//         },
//         {
//             date: "UI/UX & Prototyping",
//             title: "Figma",
//             description: "Proficient in Figma for designing clean, interactive UI/UX layouts, wireframes, and prototypes. Focused on translating ideas into user-friendly designs and improving usability and visual appeal across web and mobile platforms.",
//         }
//     ];

//     return (
//         <div className="skills" id='Skills'>
//             <br></br>
//             <div className="stitle">My <span>Skills</span></div>
//             <div className="timeline">
//                 {skills.map((skill, index) => (
//                     <div key={index} className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}>
//                         <div className="timeline-content">
//                             <div className="timeline-date">{skill.date}</div>
//                             <h3 style={{ lineHeight: '1.7rem' }}>{skill.title}</h3>
//                             <p>{skill.description}</p>
//                         </div>
//                     </div>
//                 ))}
//                 <div className="timeline-line"></div>
//             </div>
//         </div>
//     );
// };

// export default Skills;

const Skills = () => {
    const skills = [
        {
            date: "Frontend Development",
            title: "HTML5, CSS3, JavaScript, React.js, React Native",
            description: "Experienced in building responsive and interactive web and mobile applications using HTML5, CSS3, JavaScript, React.js, and React Native. Skilled in developing reusable components, managing application state, implementing responsive layouts, and creating user-friendly interfaces with a focus on performance and maintainability."
        },
        {
            date: "Backend Development",
            title: "Node.js, Express.js, FastAPI, REST APIs",
            description: "Hands-on experience in backend development using Node.js, Express.js, and FastAPI. Proficient in designing and developing RESTful APIs, implementing server-side logic, handling HTTP requests and responses, and building modular backend architectures. Familiar with API integration, authentication, and developing scalable backend services."
        },

{
    date: "AI & Generative AI",
    title: "LangChain, LangGraph, RAG, LLMs, NLP, ChromaDB, Sentence Transformers",
    description: "Hands-on experience with LangChain, LangGraph, RAG, and Large Language Models (LLMs). Familiar with multi-agent orchestration, semantic search, document embeddings, vector databases, and NLP techniques using ChromaDB and Sentence Transformers."
},
        {
            date: "Programming Languages & Databases",
            title: "Python, Java, C++, C, MySQL, MongoDB, SQLite, SQL",
            description: "Proficient in Python, Java, C++, and C, with a strong foundation in Object-Oriented Programming (OOP), Data Structures and Algorithms (DSA), and problem-solving. Experienced in working with relational and NoSQL databases, including MySQL, MongoDB, and SQLite, with an understanding of SQL queries, database design, and data management."
        },
{
    date: "Software Engineering & Tools",
    title: "OOP, DSA, SDLC, Agile, Git, VS Code, Postman, Figma",
    description: "Strong understanding of software engineering principles, including Object-Oriented Programming, Data Structures and Algorithms, Software Development Life Cycle (SDLC), and Agile methodologies. Hands-on experience using Git for version control, VS Code for development, Postman for testing and debugging, and Figma for designing wireframes, UI layouts, and interactive prototypes."
}
    ];

    return (
        <div className="skills" id='Skills'>
            <br></br>
            <div className="stitle">My <span>Skills</span></div>

            <div className="timeline">
                {skills.map((skill, index) => (
                    <div
                        key={index}
                        className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
                    >
                        <div className="timeline-content">
                            <div className="timeline-date">{skill.date}</div>
                            <h3 style={{ lineHeight: '1.7rem' }}>
                                {skill.title}
                            </h3>
                            <p>{skill.description}</p>
                        </div>
                    </div>
                ))}

                <div className="timeline-line"></div>
            </div>
        </div>
    );
};

export default Skills;
