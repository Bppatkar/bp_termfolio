// components/sections/Contact.tsx
'use client';

import { motion } from 'framer-motion';
import { useForm, ValidationError } from '@formspree/react';
import { Mail, Phone, Send } from 'lucide-react';
import { SiGithub, SiLeetcode } from '@icons-pack/react-simple-icons';
import { LinkedInIcon } from '@/components/ui/icons';
import { PROFILE } from '@/lib/constants';

export default function Contact() {
  const [state, handleSubmit] = useForm('xzbnkyej');

  if (state.succeeded) {
    return (
      <section
        id="contact"
        className="min-h-screen py-20 px-4 sm:px-6 flex items-center justify-center"
      >
        <div className="max-w-md w-full text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="w-20 h-20 bg-(--neon)/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <svg
              className="w-10 h-10 text-(--neon)"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </motion.div>
          <h3 className="text-2xl font-bold text-(--neon) mb-2">
            Message Sent! 🎉
          </h3>
          <p className="text-(--text-secondary)">
            Thank you for your message! I'll get back to you within 24 hours.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 text-(--neon) font-mono-terminal text-sm hover:underline"
          >
            $ send another message
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="min-h-screen py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono-terminal text-sm text-(--neon) mb-3"
        >
          {'// contact'}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6"
        >
          Let's Build Something
          <br />
          <span className="text-(--neon)">Together</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-(--text-secondary) mb-10 max-w-lg"
        >
          Have a project in mind? Let's talk! I'm always open to discussing new
          opportunities.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full px-4 py-3 bg-(--bg-elevated) border border-(--border) rounded text-(--text-primary) placeholder:text-(--text-tertiary) focus:outline-none focus:border-(--neon) transition"
              />
              <ValidationError
                prefix="Name"
                field="name"
                errors={state.errors}
                className="text-red-400 text-sm mt-1"
              />
            </div>

            <div>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="your.email@example.com"
                required
                className="w-full px-4 py-3 bg-(--bg-elevated) border border-(--border) rounded text-(--text-primary) placeholder:text-(--text-tertiary) focus:outline-none focus:border-(--neon) transition"
              />
              <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
                className="text-red-400 text-sm mt-1"
              />
            </div>

            <div>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="Phone Number (optional)"
                className="w-full px-4 py-3 bg-(--bg-elevated) border border-(--border) rounded text-(--text-primary) placeholder:text-(--text-tertiary) focus:outline-none focus:border-(--neon) transition"
              />
            </div>

            <div>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your project, timeline, and requirements..."
                rows={4}
                required
                className="w-full px-4 py-3 bg-(--bg-elevated) border border-(--border) rounded text-(--text-primary) placeholder:text-(--text-tertiary) focus:outline-none focus:border-(--neon) transition resize-none"
              />
              <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
                className="text-red-400 text-sm mt-1"
              />
            </div>

            <button
              type="submit"
              disabled={state.submitting}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-(--neon) text-black font-mono-terminal font-semibold rounded hover:opacity-90 transition disabled:opacity-50"
            >
              {state.submitting ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-black"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  Send Message <Send size={16} />
                </>
              )}
            </button>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <div className="border border-(--border) rounded-lg p-6 space-y-4">
              <p className="font-mono-terminal text-xs text-(--neon)">
                $ find . -name "*contact*"
              </p>

              <a
                href="mailto:bhanupratappatkar777@gmail.com"
                className="flex items-center gap-3 text-(--text-secondary) hover:text-(--neon) transition p-2 rounded hover:bg-(--bg-elevated)"
              >
                <Mail size={18} className="text-(--neon)" />
                <span>bhanupratappatkar777@gmail.com</span>
              </a>

              <a
                href="tel:+918085274599"
                className="flex items-center gap-3 text-(--text-secondary) hover:text-(--neon) transition p-2 rounded hover:bg-(--bg-elevated)"
              >
                <Phone size={18} className="text-(--neon)" />
                <span>+91 8085274599</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-(--text-secondary) hover:text-(--neon) transition p-2 rounded hover:bg-(--bg-elevated)"
              >
                <SiGithub size={18} className="text-(--neon)" />
                <span>github.com/Bppatkar</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-(--text-secondary) hover:text-(--neon) transition p-2 rounded hover:bg-(--bg-elevated)"
              >
                <LinkedInIcon size={18} />
                <span>linkedin.com/in/bppatkar</span>
              </a>

              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-(--text-secondary) hover:text-(--neon) transition p-2 rounded hover:bg-(--bg-elevated)"
              >
                <SiLeetcode size={18} className="text-(--neon)" />
                <span>leetcode.com/u/Bppatkar</span>
              </a>
            </div>

            <div className="border border-(--border) rounded-lg p-6">
              <p className="font-mono-terminal text-xs text-(--neon)">
                $ echo $STATUS
              </p>
              <p className="text-(--text-secondary) mt-2">
                🚀 Available for freelance & full-time opportunities
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
