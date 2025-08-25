import React, { } from "react";
import { motion,} from "framer-motion";
import AboutPic from "../assets/WhatsApp Image 2025-05-24 at 15.53.34_b085addd.jpg";


const aboutPicture={
    initial:{
      x:-100,opacity:0
    },
    animate:{
      x:0,
      opacity:1,
      transition:{
        duration:1,
      }
    }
          
  
}
function About() {
  return (
    <div className="text-white">
      <h1 className="text-center text-3xl font-semibold py-14">About <span className="text-gray-400">Me</span></h1>
      <div className="flex  flex-wrap  overflow-hidden gap-y-3 px-2">
        <motion.div className="w-full md:w-1/2"
        initial={{x:-100,opacity:0}}
        whileInView={{x:0,opacity:1}}
        transition={{duration:.5}}
        >
          <div className="flex  justify-center ">
            <img className="w-full max-w-[400px] rounded-xl" src={AboutPic} alt="" />
          </div>

        </motion.div>
          <motion.div 
          initial={{x:100,opacity:0}}
          whileInView={{x:0,opacity:1}}
          transition={{duration:.5}}
           className="w-full md:w-1/2 flex justify-center">
            <h1 className="text-white max-w-[600px] md:px-2">
            I am a passionate and detail-oriented Front-End Developer with a strong drive for creating modern, responsive, and user-friendly web applications. My journey in web development has equipped me with a solid foundation in HTML, CSS, JavaScript, and React.js, allowing me to bring designs to life with clean, efficient, and scalable code.
            Beyond technical skills, I have a creative mindset and a keen eye for design, which helps me build interfaces that are not only functional but also visually appealing and intuitive for users. I enjoy problem-solving, debugging, and optimizing performance to ensure seamless user experiences.
            I believe in the power of continuous learning and professional growth. Whether it’s exploring new frameworks, following industry best practices, or contributing to collaborative projects, I am always eager to expand my knowledge and stay aligned with the latest advancements in web development.
            My ultimate goal is to apply my skills and passion to real-world projects, contribute meaningfully to innovative teams, and grow as a developer who can bridge the gap between design and technology. I am always ready to embrace challenges, adapt quickly, and push boundaries to deliver impactful solutions.
            </h1>
            
          </motion.div>
      </div>
    </div> 
  );
}

export default About;
