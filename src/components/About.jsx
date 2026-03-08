import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import { personalInfo } from "../data/personalInfo";
import SectionTitle from "./common/SectionTitle";
import profilePhoto from "../assets/images/DSC03804.jpg";

const About = () => {
  return (
    <section id="about" style={{ paddingTop: '4rem', paddingBottom: '4rem' }} className="bg-dark-light">
      <div className="section-container">
        <SectionTitle
          title="About Me"
          subtitle="Get to know me a little better"
        />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2.5rem' }} className="md-row-layout">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="shrink-0"
          >
            <div className="w-52 h-52 sm:w-60 sm:h-60 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-primary to-secondary p-1 shadow-xl shadow-primary/10">
              <div className="w-full h-full rounded-full bg-dark-light flex items-center justify-center overflow-hidden">
                <img
                  src={profilePhoto}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex-1 min-w-0"
          >
            {personalInfo.bio.map((paragraph, index) => (
              <p key={index} className="text-gray text-base leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap gap-6 mt-6 text-sm text-gray">
              <div>
                <span className="text-light font-medium">Email: </span>
                {personalInfo.email}
              </div>
              <div>
                <span className="text-light font-medium">Location: </span>
                {personalInfo.location}
              </div>
            </div>

            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-medium hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105"
              style={{ marginTop: '2rem', padding: '0.75rem 1.75rem' }}
            >
              <FiDownload />
              Download Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
