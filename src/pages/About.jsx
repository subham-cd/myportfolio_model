import { motion } from "framer-motion";
import { CTA } from "../components";
import { experiences, skills } from "../constants";

const About = () => {
  return (
    <section className="max-container">
      <h1 className="head-text">
        Hello, I'm{" "}
        <span className="blue-gradient_text font-semibold drop-shadow">
          Subham
        </span>{" "}
        👋
      </h1>

      <div className="mt-5 flex flex-col gap-3 text-slate-500">
        <p>
          An aspiring Software Engineer who learns every day, codes every day, and strives to solve problems through code. 👨‍💻
        </p>
      </div>

      {/* --- SKILLS SECTION --- */}
      <div className="py-10 flex flex-col">
        <h3 className="subhead-text">My Skills/My hardwork</h3>
        <div className="mt-16 flex flex-wrap gap-12">
          {skills.map((skill) => (
            <div className="block-container w-20 h-20" key={skill.name}>
              <div className="btn-back rounded-xl" />
              <div className="btn-front rounded-xl flex justify-center items-center">
                <img
                  src={skill.imageUrl}
                  alt={skill.name}
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- EXPERIENCE SECTION (Animate on Scroll) --- */}
      <div className="py-16">
        <h3 className="subhead-text text-center md:text-left">Work Experience.</h3>
        
        <div className="mt-12 relative flex flex-col">
          {/* Center Line (Visible only on desktop) */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-slate-200" />
          
          {/* Mobile Side Line */}
          <div className="md:hidden absolute left-4 h-full w-0.5 bg-slate-200" />

          {experiences.map((experience, index) => (
            <div 
              key={`experience-${index}`} 
              className={`relative mb-12 flex items-center justify-between w-full ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Spacer for desktop layout */}
              <div className="hidden md:block w-[45%]" />

              {/* Central Icon */}
              <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 z-10">
                <div 
                  className="flex items-center justify-center w-10 h-10 rounded-full ring-4 ring-white shadow-lg overflow-hidden"
                  style={{ background: experience.iconBg }}
                >
                  <img
                    src={experience.icon}
                    alt={experience.company_name}
                    className="w-[70%] h-[70%] object-contain"
                  />
                </div>
              </div>

              {/* Animated Content Card */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
                className="w-full md:w-[45%] pl-12 md:pl-0"
              >
                <div 
                  className="p-6 bg-white rounded-xl border-b-4 shadow-sm hover:shadow-xl transition-all duration-300"
                  style={{ borderBottomColor: experience.iconBg }}
                >
                  <div className="flex flex-col mb-4">
                    <h3 className="text-black text-xl font-poppins font-semibold">
                      {experience.title}
                    </h3>
                    <p className="text-blue-500 font-medium text-base mb-1">
                      {experience.company_name}
                    </p>
                    <span className="text-slate-400 text-sm font-bold bg-slate-50 px-2 py-1 rounded-md self-start">
                      {experience.date}
                    </span>
                  </div>

                  <ul className="list-disc ml-5 space-y-2">
                    {experience.points.map((point, i) => (
                      <li
                        key={`experience-point-${i}`}
                        className="text-slate-600 font-normal pl-1 text-sm leading-relaxed"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-slate-200" />
      <CTA />
    </section>
  );
};

export default About;