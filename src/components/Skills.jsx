import { motion } from "framer-motion";
import { skills } from "../data/skills";
import SectionTitle from "./common/SectionTitle";

const Skills = () => {
  return (
    <section id="skills" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div className="section-container">
        <SectionTitle
          title="Skills"
          subtitle="Technologies and tools I work with"
        />

        <div className="space-y-12">
          {skills.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold font-poppins text-primary mb-6">
                {group.category}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {group.items.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="flex flex-col items-center gap-3 rounded-xl bg-dark-light border border-dark-lighter/50 hover:border-primary/50 transition-colors duration-300 min-w-0"
                    style={{ padding: '1.5rem 1.25rem' }}
                  >
                    <skill.icon
                      style={{ color: skill.color, fontSize: '2rem', flexShrink: 0 }}
                    />
                    <span className="text-sm text-gray font-medium">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
