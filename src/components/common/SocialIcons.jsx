import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { personalInfo } from "../../data/personalInfo";

const SocialIcons = ({ size = "text-xl" }) => {
  const socials = [
    {
      icon: FaLinkedinIn,
      url: personalInfo.social.linkedin,
      label: "LinkedIn",
    },
    {
      icon: FaGithub,
      url: personalInfo.social.github,
      label: "GitHub",
    },
  ];

  return (
    <div className="flex items-center gap-4">
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className={`${size} text-gray hover:text-primary transition-all duration-300 hover:scale-110`}
        >
          <social.icon />
        </a>
      ))}
    </div>
  );
};

export default SocialIcons;
