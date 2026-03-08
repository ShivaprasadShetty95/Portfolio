import { motion } from "framer-motion";

const SectionTitle = ({ title, subtitle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      style={{ textAlign: 'center', marginBottom: '4rem' }}
    >
      <h2 className="text-3xl md:text-4xl font-bold font-poppins" style={{ marginBottom: '0.75rem' }}>
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray text-base" style={{ maxWidth: '32rem', marginLeft: 'auto', marginRight: 'auto' }}>{subtitle}</p>
      )}
      <div
        style={{ width: '5rem', height: '4px', marginLeft: 'auto', marginRight: 'auto', marginTop: '1rem', borderRadius: '9999px' }}
        className="bg-gradient-to-r from-primary to-secondary"
      />
    </motion.div>
  );
};

export default SectionTitle;
