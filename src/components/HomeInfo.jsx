import { Link } from "react-router-dom";
import { arrow } from "../assets/icons";

const InfoBox = ({ children, link, btnText }) => {
  return (
    <div className="info-box neo-brutalism-blue">
      <p className="font-medium sm:text-xl text-center">
        {children}
      </p>

      <Link to={link} className="neo-brutalism-white neo-btn">
        {btnText}
        <img src={arrow} alt="arrow" className="w-4 h-4 object-contain" />
      </Link>
    </div>
  );
};

const HomeInfo = ({ currentStage }) => {
  if (currentStage === 1) {
    return (
      <h1 className="sm:text-xl sm:leading-snug text-center neo-brutalism-blue py-4 px-8 text-white mx-5">
        Hi, I'm
        <span className="font-semibold mx-2 text-white">Subham</span>
        👋
        <br />
        An aspiring Software Engineer.
      </h1>
    );
  }

  if (currentStage === 2) {
    return (
      <InfoBox link="/about" btnText="Know more about me">
        I’m a curious Computer Science student 🕹️ 
        who enjoys turning ideas into real-world applications through code
      </InfoBox>
    );
  }

  if (currentStage === 3) {
    return (
      <InfoBox link="/projects" btnText="View my projects">
        Explore some of the projects where I turned ideas into functional web applications 🛰️
      </InfoBox>
    );
  }

  if (currentStage === 4) {
    return (
      <InfoBox link="/contact" btnText="Let's talk">
        Need a project done or looking for a developer? <br />
        I’m just a few keystrokes away ⌨️
      </InfoBox>
    );
  }

  return null;
};

export default HomeInfo;
