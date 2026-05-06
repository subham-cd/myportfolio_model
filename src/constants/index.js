import { meta, shopify, starbucks, tesla } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript,
    threejs,
    gsap,
    python,
    docker,
    kubernetes,
    githubactions


} from "../assets/icons";

export const skills = [
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: threejs, // Make sure to import this from assets
        name: "Three.js",
        type: "Frontend/3D",
    },
    {
        imageUrl: gsap, // Make sure to import this from assets
        name: "GSAP",
        type: "Animation",
    },
    {
        imageUrl: react, // Make sure to import this from assets
        name: "React Native",
        type: "Mobile",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: python, // Make sure to import this from assets
        name: "Python",
        type: "Backend/AI",
    },
    {
        imageUrl: docker, // Make sure to import this from assets
        name: "Docker",
        type: "DevOps",
    },
    {
        imageUrl: kubernetes, // Make sure to import this from assets
        name: "Kubernetes",
        type: "DevOps",
    },
    {
        imageUrl: githubactions, // Make sure to import this from assets
        name: "GitHub Actions",
        type: "CI/CD",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    }
    
];

export const experiences = [
    {
        title: "Freelance Web Developer",
        company_name: "Client Project (Blog Application)",
        icon: react, // Aap yahan koi bhi relevant icon use kar sakte hain
        iconBg: "#b7e4c7",
        date: "2025 - Present",
        points: [
            "Designed and developed a fully functional blog application for a client using Next.js and modern styling.",
            "Implemented a dynamic content management system (CMS) approach to allow the client to post updates easily.",
            "Optimized the website for performance and SEO, ensuring fast load times and better search visibility.",
            "Ensured fully responsive design for seamless viewing across mobile, tablet, and desktop devices.",
        ],
    },
    {
        title: "Full Stack Project Developer",
        company_name: "Personal Projects",
        icon: mongodb,
        iconBg: "#fbc3bc",
        date: "2023 - present",
        points: [
            "Built several full-stack applications (MERN stack) to solve real-world problems and enhance user experience.",
            "Integrated secure user authentication and authorization using technologies like JWT or Firebase.",
            "Managed databases using MongoDB, ensuring efficient data retrieval and storage logic.",
            "Focused on clean code architecture and reusable component patterns in React.",
        ],
    },
    {
        title: "Open Source Contributor / Learner",
        company_name: "Self-Employed",
        icon: github,
        iconBg: "#accbe1",
        date: "Ongoing",
        points: [
            "Actively learning and implementing new technologies like Next.js and TypeScript into existing workflows.",
            "Maintaining a consistent coding streak on GitHub, contributing to various personal and community repositories.",
            "Participating in code reviews and learning from the developer community to improve coding standards.",
        ],
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/subham-cd',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/subhamsingh8210344/',
    }
];

export const projects = [
    {
        title: "Mocky AI",
        description: "A career operating system with AI mock interviews, ATS resume analysis, GitHub audit, and role-based coding assessments powered by Groq + Llama models.",
        tech: ["React", "TypeScript", "FastAPI", "Groq", "Docker", "TailwindCSS"],
        theme: 'btn-back-purple',
        iconUrl: nextjs,
        link: "https://mocky-p3ln.vercel.app/",
    },
    {
        title: "Spam Guard AI",
        description: "A full-stack spam detection platform using a custom-trained Logistic Regression + TF-IDF model with confidence scoring, keyword highlighting, and feedback loop support.",
        tech: ["React", "FastAPI", "Scikit-Learn", "TailwindCSS", "Framer Motion", "Pandas"],
        theme: 'btn-back-red',
        iconUrl: python,
        link: "https://fairlens-two-tan.vercel.app/",
    },
    {
        title: "Food Delivery App (Foodxieee)",
        description: "A comprehensive MERN stack food delivery platform with user authentication, restaurant management, and real-time order processing.",
        tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
        theme: 'btn-back-blue', // Map this to your existing icon container colors
        iconUrl: react, 
        link: "https://foodxieee-frontend.onrender.com",
    },
    {
        title: "Converso (AI Teacher)",
        description: "Real-time AI Teaching Platform using Next.js and Vapi. Features instant interactive AI responses for students.",
        tech: ["Next.js", "Supabase", "Vapi AI", "Clerk", "TailwindCSS"],
        theme: 'btn-back-purple',
        iconUrl: nextjs,
        link: "https://saas-app-lake.vercel.app/",
    },
    {
        title: "ResumeMind",
        description: "AI-powered resume analyzer generating ATS scores and improvement suggestions using PDF.js and Zustand.",
        tech: ["React", "Vite", "TailwindCSS", "Zustand", "PDF.js"],
        theme: 'btn-back-black',
        iconUrl: tailwindcss,
        link: "https://resume-analyzer-orpin-pi.vercel.app/",
    },
    {
        title: "EcoRise",
        description: "A gamified MERN platform for environmental awareness with interactive challenges and leaderboards.",
        tech: ["MongoDB", "Express", "React", "Node.js", "TailwindCSS"],
        theme: 'btn-back-green',
        iconUrl: mongodb,
        link: "https://eco-rise.vercel.app/",
    },
    {
        title: "Arcaya",
        description: "A mystical universe presentation site with challenging quests, built with Next.js and high-end animations.",
        tech: ["Next.js", "Node.js", "MongoDB", "JWT"],
        theme: 'btn-back-red',
        iconUrl: nextjs,
        link: "https://glowing-haupia-bc4ffa.netlify.app/",
    },
    {
        title: "StudyWise Keeper",
        description: "A minimal and efficient study management app built with TypeScript for organizing student notes effortlessly.",
        tech: ["TypeScript", "React", "Vite", "Zustand"],
        theme: 'btn-back-yellow',
        iconUrl: typescript,
        link: "https://study-wise-keeper.vercel.app/",
    },
    {
        title: "GTA Image Website",
        description: "A visually appealing frontend site inspired by GTA imagery, showcasing modern CSS techniques.",
        tech: ["HTML", "CSS", "JavaScript"],
        theme: 'btn-back-pink',
        iconUrl: javascript,
        link: "https://gta-imag.netlify.app/",
    }
];
