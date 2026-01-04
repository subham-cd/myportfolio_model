import { Link } from "react-router-dom";
import { CTA, Footer } from "../components";
import { projects } from "../constants";
import { arrow } from "../assets/icons";

const Projects = () => {
  return (
    <section className='max-container'>
      <h1 className='head-text'>
        My{" "}
        <span className='blue-gradient_text drop-shadow font-semibold'>
          Projects
        </span>
      </h1>

      <div className='mt-5 flex flex-col gap-3 text-slate-500'>
        <p className='leading-relaxed'>
          As a student developer, I have built these projects to solve real-world 
          problems and master the modern web stack. From AI-powered education 
          tools to complex MERN applications, each project represents a 
          milestone in my coding journey. Most are open-source, so feel free to 
          check the code and live demos!
        </p>
      </div>

      <div className='flex flex-wrap my-20 gap-16'>
        {projects.map((project) => (
          <div className='lg:w-[400px] w-full' key={project.title}>
            <div className='block-container w-12 h-12'>
              {/* project.theme is pulled from your index.js constants */}
              <div className={`btn-back rounded-xl ${project.theme}`} />
              <div className='btn-front rounded-xl flex justify-center items-center'>
                <img
                  src={project.iconUrl}
                  alt='project-icon'
                  className='w-1/2 h-1/2 object-contain'
                />
              </div>
            </div>

            <div className='mt-5 flex flex-col'>
              <h4 className='text-2xl font-poppins font-semibold'>
                {project.title}
              </h4>
              
              <p className='mt-2 text-slate-500 leading-relaxed'>
                {project.description}
              </p>

              {/* Tech Stack Tags - Highlights your specific skills */}
              <div className='mt-3 flex flex-wrap gap-2'>
                {project.tech.map((tag) => (
                  <span 
                    key={tag} 
                    className='text-xs font-medium bg-blue-50 text-blue-600 px-2 py-1 rounded-md border border-blue-100'
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className='mt-5 flex items-center gap-2 font-poppins'>
                <Link
                  to={project.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='font-semibold text-blue-600 hover:underline'
                >
                  Live Link
                </Link>
                <img
                  src={arrow}
                  alt='arrow'
                  className='w-4 h-4 object-contain'
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className='border-slate-200' />

      <CTA />
      <Footer/>
    </section>
  );
};

export default Projects;