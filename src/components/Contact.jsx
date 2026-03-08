import { useState } from "react";
import { motion } from "framer-motion";
import { FiSend, FiMail, FiMapPin } from "react-icons/fi";
import { personalInfo } from "../data/personalInfo";
import SectionTitle from "./common/SectionTitle";
import SocialIcons from "./common/SocialIcons";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Integration with EmailJS or Formspree goes here.
    // For now, show a success message.
    setStatus("success");
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setStatus(null), 4000);
  };

  return (
    <section id="contact" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div className="section-container">
        <SectionTitle
          title="Get In Touch"
          subtitle="Have a question or want to work together? Drop me a message!"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12" style={{ maxWidth: '56rem', marginLeft: 'auto', marginRight: 'auto' }}>
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold font-poppins text-light">
              Let&apos;s talk
            </h3>
            <p className="text-gray text-base leading-relaxed">
              I&apos;m always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <FiMail className="text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray">Email</p>
                  <p className="text-light text-sm">{personalInfo.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <FiMapPin className="text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray">Location</p>
                  <p className="text-light text-sm">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-sm text-gray mb-3">Find me on</p>
              <SocialIcons size="text-xl" />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
                className="w-full px-5 py-3.5 bg-dark border border-dark-lighter/50 rounded-lg text-light placeholder-gray/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all duration-300 text-sm"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Your Email"
                className="w-full px-5 py-3.5 bg-dark border border-dark-lighter/50 rounded-lg text-light placeholder-gray/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all duration-300 text-sm"
              />
            </div>
            <div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Your Message"
                className="w-full px-5 py-3.5 bg-dark border border-dark-lighter/50 rounded-lg text-light placeholder-gray/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all duration-300 resize-none text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-medium hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-[1.02]"
            >
              <FiSend />
              Send Message
            </button>

            {status === "success" && (
              <p className="text-green-400 text-sm text-center">
                Message sent successfully! I&apos;ll get back to you soon.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
