import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";
import { personalInfo } from "../../data/personalInfo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-light border-t border-dark-lighter/30 py-8">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray text-sm">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>

          <p className="text-gray text-sm flex items-center gap-1">
            Built with <FiHeart className="text-red-500" /> using React
          </p>

          <div className="flex items-center gap-4">
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray hover:text-primary transition-colors duration-300"
            >
              <FaLinkedinIn />
            </a>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray hover:text-primary transition-colors duration-300"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
