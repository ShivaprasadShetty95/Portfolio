import { motion } from "framer-motion";
import { MdSecurity, MdDashboard } from "react-icons/md";
import { FaFlask, FaDatabase } from "react-icons/fa";
import { projects } from "../data/projects";
import SectionTitle from "./common/SectionTitle";

const projectIcons = {
  "SIEM Product": [MdSecurity, MdDashboard],
  "Educational Research Suite": [FaFlask, FaDatabase],
};

const Projects = () => {
  return (
    <section id="projects" style={{ paddingTop: '4rem', paddingBottom: '4rem' }} className="bg-dark-light">
      <div className="section-container">
        <SectionTitle
          title="Projects"
          subtitle="Some of my recent work"
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem', maxWidth: '56rem', marginLeft: 'auto', marginRight: 'auto' }} className="project-grid">
          {projects.map((project, index) => {
            const icons = projectIcons[project.title] || [];
            return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              style={{ borderRadius: '0.75rem', overflow: 'hidden', border: '1px solid rgba(51, 65, 85, 0.5)' }}
              className="group bg-dark hover:border-primary/50 transition-colors duration-300"
            >
              {/* Project Image */}
              <div style={{
                height: '12rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1.5rem',
                background: index === 0
                  ? 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.1))'
                  : 'linear-gradient(135deg, rgba(168,85,247,0.15), rgba(99,102,241,0.1))',
              }}>
                {icons.map((Icon, i) => (
                  <Icon key={i} style={{ fontSize: '3.5rem', color: 'rgba(99,102,241,0.5)' }} />
                ))}
              </div>

              {/* Content */}
              <div style={{ padding: '1.5rem' }}>
                <h3 className="text-xl font-semibold font-poppins text-light" style={{ marginBottom: '0.5rem' }}>
                  {project.title}
                </h3>
                <p className="text-gray text-sm leading-relaxed" style={{ marginBottom: '1rem' }}>
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs text-primary"
                      style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', backgroundColor: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)' }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
