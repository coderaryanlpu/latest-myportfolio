import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    typescript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    git,
    figma,
    docker,
    meta,
    starbucks,
    tesla,
    shopify,
    carrent,
    jobit,
    tripguide,
    threejs,
} from "../assets";

export const navLinks = [
    {
        id: "about",
        title: "About",
    },
    {
        id: "work",
        title: "Work",
    },
    {
        id: "contact",
        title: "Contact",
    },
];

const services = [
    {
        title: "Web Developer",
        icon: web,
    },
    {
        title: "React Native Developer",
        icon: mobile,
    },
    {
        title: "Backend Developer",
        icon: backend,
    },
    {
        title: "Web3 Specialist",
        icon: creator,
    },
];

const technologies = [
    {
        name: "HTML 5",
        icon: html,
    },
    {
        name: "CSS 3",
        icon: css,
    },
    {
        name: "JavaScript",
        icon: javascript,
    },
    {
        name: "React JS",
        icon: reactjs,
    },
    {
        name: "Tailwind CSS",
        icon: tailwind,
    },
    {
        name: "Node JS",
        icon: nodejs,
    },
    {
        name: "git",
        icon: git,
    },
    {
        name: "docker",
        icon: docker,
    },
];

const experiences = [
    {
        title: "Software Engineer",
        company_name: "Freelance",
        icon: starbucks,
        iconBg: "#383E56",
        date: "Present",
        points: [
            "Developing and maintaining web applications using React.js and other related technologies.",
            "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
            "Implementing responsive design and ensuring cross-browser compatibility.",
            "Participating in code reviews and providing constructive feedback to other developers.",
        ],
    },
];

const testimonials = [];

const projects = [
    {
        name: "Crypto Transfer Bot",
        description:
            "Telegram bot for manual and automatic generic asset transfer supporting TRC20, ERC20, and BEP20 tokens. Includes approval mechanisms.",
        tags: [
            {
                name: "web3",
                color: "blue-text-gradient",
            },
            {
                name: "telegram-api",
                color: "green-text-gradient",
            },
            {
                name: "solidity",
                color: "pink-text-gradient",
            },
        ],
        image: carrent,
        source_code_link: "https://github.com",
    },
    {
        name: "ATM Simulator",
        description:
            "A banking simulation application allowing users to simulate ATM operations like withdrawal, deposit, and balance inquiry using Java/Node and MySQL.",
        tags: [
            {
                name: "java",
                color: "blue-text-gradient",
            },
            {
                name: "mysql",
                color: "green-text-gradient",
            },
            {
                name: "node",
                color: "pink-text-gradient",
            },
        ],
        image: jobit,
        source_code_link: "https://github.com",
    },
    {
        name: "Stripe Payment Gateway",
        description:
            "E-commerce integration of Stripe payment gateway for secure transaction processing.",
        tags: [
            {
                name: "react",
                color: "blue-text-gradient",
            },
            {
                name: "stripe",
                color: "green-text-gradient",
            },
            {
                name: "scss",
                color: "pink-text-gradient",
            },
        ],
        image: tripguide,
        source_code_link: "https://github.com",
    },
];

export { services, technologies, experiences, testimonials, projects };
