import React from "react";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { motion } from "framer-motion";
import { Code2, Cpu, Database, Layout, Server, Terminal, Globe, Shield } from "lucide-react";
import { fadeIn, textVariant } from "../utils/motion";
import { styles } from "../styles";

// Map tech names to Lucide icons
const iconMap = {
    "HTML 5": <Layout size={40} color="#e34c26" />,
    "CSS 3": <Layout size={40} color="#264de4" />,
    "JavaScript": <Code2 size={40} color="#f0db4f" />,
    "React JS": <Code2 size={40} color="#61dbfb" />,
    "Tailwind CSS": <Layout size={40} color="#38b2ac" />,
    "Node JS": <Server size={40} color="#68a063" />,
    "Solidity": <Cpu size={40} color="#ffffff" />,
    "Ether.js": <Database size={40} color="#ffffff" />,
    "TronWeb": <Globe size={40} color="#eb0029" />,
    "git": <Terminal size={40} color="#f1502f" />,
    "docker": <Shield size={40} color="#2496ed" />,
};

const Tech = () => {
    return (
        <>
            <motion.div variants={textVariant()}>
                <p className={styles.sectionSubText}>My skills</p>
                <h2 className={styles.sectionHeadText}>Technologies.</h2>
            </motion.div>

            <div className='flex flex-row flex-wrap justify-center gap-10 mt-10'>
                {technologies.map((technology, index) => (
                    <motion.div
                        key={technology.name}
                        variants={fadeIn("up", "spring", index * 0.1, 0.75)}
                        className='w-28 h-28 bg-tertiary rounded-full flex justify-center items-center shadow-card cursor-pointer hover:bg-white/10 transition-colors animate-float'
                        title={technology.name}
                    >
                        {iconMap[technology.name] || <Code2 size={40} />}
                    </motion.div>
                ))}
            </div>
        </>
    );
};

export default SectionWrapper(Tech, "");
