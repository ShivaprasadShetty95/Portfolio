import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { personalInfo } from "../data/personalInfo";
import SocialIcons from "./common/SocialIcons";

const Hero = () => {
  const typeSequence = personalInfo.roles.flatMap((role) => [role, 2000]);

  return (
    <section
      id="home"
      className="min-h-screen relative overflow-hidden"
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-light to-dark" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="section-container relative z-10" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary font-medium mb-4 text-lg">
            Hello, I&apos;m
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold font-poppins" style={{ marginBottom: '1.5rem' }}>
            {personalInfo.name}
          </h1>

          <div className="text-2xl sm:text-3xl md:text-4xl text-gray font-light mb-8 min-h-[3rem]">
            <TypeAnimation
              sequence={typeSequence}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            />
          </div>

          <p className="text-gray text-lg mb-10" style={{ maxWidth: '42rem', marginLeft: 'auto', marginRight: 'auto' }}>
            {personalInfo.tagline}
          </p>

          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
            <Link
              to="projects"
              smooth
              offset={-64}
              duration={500}
              className="bg-gradient-to-r from-primary to-secondary text-white rounded-full font-medium cursor-pointer hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105"
              style={{ padding: '0.85rem 2.5rem', fontSize: '0.95rem' }}
            >
              View Projects
            </Link>
            <Link
              to="contact"
              smooth
              offset={-64}
              duration={500}
              className="border border-primary text-primary rounded-full font-medium cursor-pointer hover:bg-primary hover:text-white transition-all duration-300"
              style={{ padding: '0.85rem 2.5rem', fontSize: '0.95rem' }}
            >
              Contact Me
            </Link>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
            <SocialIcons size="text-2xl" />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray/50 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-primary rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
