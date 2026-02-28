import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Send, CheckCircle } from 'lucide-react';
import Button from '../ui/Button';
import emailjs from 'emailjs-com';

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const ContactForm: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    try {
      
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
        },
        publicKey
      );
      setIsSubmitted(true);
      reset();
    } catch (error) {
      alert('Failed to send message. Please try again later.');
      console.error('EmailJS error:', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card rounded-xl p-6 md:p-8"
    >
      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <CheckCircle className="w-16 h-16 text-success-500 mx-auto mb-6" />
          <h3 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">Message Sent!</h3>
          <p className="mb-6 text-slate-700 dark:text-slate-300">
            Thank you for reaching out. I'll get back to you as soon as possible.
          </p>
          <Button onClick={() => setIsSubmitted(false)} variant="outline">
            Send Another Message
          </Button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Name
            </label>
            <input
              id="name"
              type="text"
              className={`w-full rounded-lg border px-4 py-2 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400 ${
                errors.name ? 'border-error-500' : 'border-sky-300/40 dark:border-cyan-200/20'
              } bg-white/80 text-slate-900 placeholder:text-slate-500 dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder:text-slate-400`}
              placeholder="Your name"
              {...register('name', { required: 'Name is required' })}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-error-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Email
            </label>
            <input
              id="email"
              type="email"
              className={`w-full rounded-lg border px-4 py-2 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400 ${
                errors.email ? 'border-error-500' : 'border-sky-300/40 dark:border-cyan-200/20'
              } bg-white/80 text-slate-900 placeholder:text-slate-500 dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder:text-slate-400`}
              placeholder="Your email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-error-500">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="subject" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              className={`w-full rounded-lg border px-4 py-2 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400 ${
                errors.subject ? 'border-error-500' : 'border-sky-300/40 dark:border-cyan-200/20'
              } bg-white/80 text-slate-900 placeholder:text-slate-500 dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder:text-slate-400`}
              placeholder="Subject of your message"
              {...register('subject', { required: 'Subject is required' })}
            />
            {errors.subject && (
              <p className="mt-1 text-sm text-error-500">{errors.subject.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              className={`w-full rounded-lg border px-4 py-2 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400 ${
                errors.message ? 'border-error-500' : 'border-sky-300/40 dark:border-cyan-200/20'
              } bg-white/80 text-slate-900 placeholder:text-slate-500 dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder:text-slate-400`}
              placeholder="Your message"
              {...register('message', {
                required: 'Message is required',
                minLength: {
                  value: 10,
                  message: 'Message must be at least 10 characters',
                },
              })}
            ></textarea>
            {errors.message && (
              <p className="mt-1 text-sm text-error-500">{errors.message.message}</p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting}
            icon={<Send className="h-4 w-4" />}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
      )}
    </motion.div>
  );
};

export default ContactForm;
