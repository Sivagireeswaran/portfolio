import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Linkedin, Github, Twitter, Instagram } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import ContactForm from '../components/contact/ContactForm';

const ContactPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Contact | Portfolio</title>
        <meta
          name="description"
          content="Get in touch to discuss your project or inquire about my services."
        />
      </Helmet>

      <div className="page-shell">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Get in Touch" 
            subtitle="Have a project in mind? Let's discuss how I can help you achieve your goals."
            center
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">Contact Information</h2>
              <p className="mb-8 text-slate-700 dark:text-slate-300">
                Feel free to reach out through any of the following channels. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start">
                  <div className="mr-4 rounded-full bg-sky-100 p-3 text-sky-700 dark:bg-slate-800 dark:text-cyan-300">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-semibold text-slate-900 dark:text-white">Email</h3>
                    <p className="text-slate-700 dark:text-slate-300">sivasath287@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="mr-4 rounded-full bg-sky-100 p-3 text-sky-700 dark:bg-slate-800 dark:text-cyan-300">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-semibold text-slate-900 dark:text-white">Location</h3>
                    <p className="text-slate-700 dark:text-slate-300">Chennai, TN</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="mr-4 rounded-full bg-sky-100 p-3 text-sky-700 dark:bg-slate-800 dark:text-cyan-300">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-semibold text-slate-900 dark:text-white">Working Hours</h3>
                    <p className="text-slate-700 dark:text-slate-300">Monday - Friday: 9am - 6pm</p>
                  </div>
                </div>
              </div>

              <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Connect with Me</h3>
              <div className="flex space-x-4">
                <a
                  href="https://www.linkedin.com/in/sivagireeswaran-s/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/70 p-3 text-slate-700 transition-colors hover:bg-sky-100 hover:text-sky-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-cyan-100/10 dark:hover:text-cyan-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://github.com/Sivagireeswaran"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/70 p-3 text-slate-700 transition-colors hover:bg-sky-100 hover:text-sky-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-cyan-100/10 dark:hover:text-cyan-300"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
                {/* <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-100 p-3 rounded-full text-gray-700 hover:bg-primary-100 hover:text-primary-600 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-100 p-3 rounded-full text-gray-700 hover:bg-primary-100 hover:text-primary-600 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a> */}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <ContactForm />
            </motion.div>
          </div>

          <div className="mt-16">
            <div className="h-96 overflow-hidden rounded-xl border border-sky-300/35 shadow-md dark:border-cyan-200/20">
              <iframe
                title="Location Map"
                className="w-full h-full border-0"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d497699.9973874144!2d79.9288569!3d13.067439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1717140000000!5m2!1sen!2sin"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
