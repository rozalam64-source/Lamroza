import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, Mail, User, MessageSquare } from 'lucide-react';
import { VisitorMessage } from '../types';

interface ContactFormProps {
  onMessageSent: (message: VisitorMessage) => void;
  themeId?: string;
}

export default function ContactForm({ onMessageSent, themeId }: ContactFormProps) {
  const isDark = themeId === 'charcoal-obsidian';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);

    // Simulate short network request
    setTimeout(() => {
      const newMessage: VisitorMessage = {
        id: `msg-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        timestamp: new Date().toLocaleString()
      };

      onMessageSent(newMessage);
      setIsSubmitting(false);
      setIsSuccess(true);
      setName('');
      setEmail('');
      setMessage('');

      // Auto clear success screen after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 800);
  };

  return (
    <div className={`border rounded-2xl p-6 md:p-8 shadow-sm transition-all duration-300 ${
      isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'
    }`}>
      <h3 className={`text-xl font-bold font-display mb-2 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
        <Send className="w-5 h-5 text-sky-400" />
        Connect with Lam Roza
      </h3>
      <p className={`text-sm mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        Interested in hiring, collaboration, or learning more? Drop a message below and see it arrive in real-time in the Inbox!
      </p>

      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center py-8 text-center"
          >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${isDark ? 'bg-emerald-950/50' : 'bg-emerald-50'}`}>
              <CheckCircle2 className="w-10 h-10 text-emerald-400" />
            </div>
            <h4 className={`text-lg font-bold font-display mb-1 ${isDark ? 'text-white' : 'text-slate-800'}`}>Message Sent Successfully!</h4>
            <p className={`text-sm max-w-sm mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Thank you for connecting. Your message has been instantly routed to the Interactive Message Hub below.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="text-xs font-bold text-sky-400 hover:text-sky-300 transition-all uppercase tracking-wider"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div>
              <label htmlFor="visitor-name" className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5 ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}>
                <User className="w-3.5 h-3.5" /> Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="visitor-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  required
                  className={`w-full border focus:border-sky-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all ${
                    isDark 
                      ? 'bg-slate-950 border-slate-850 text-white focus:ring-sky-500/20' 
                      : 'bg-slate-50 border-slate-200 text-slate-800 focus:ring-sky-100'
                  }`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="visitor-email" className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5 ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}>
                <Mail className="w-3.5 h-3.5" /> Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="visitor-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  required
                  className={`w-full border focus:border-sky-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all ${
                    isDark 
                      ? 'bg-slate-950 border-slate-850 text-white focus:ring-sky-500/20' 
                      : 'bg-slate-50 border-slate-200 text-slate-800 focus:ring-sky-100'
                  }`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="visitor-message" className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5 ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}>
                <MessageSquare className="w-3.5 h-3.5" /> Message
              </label>
              <textarea
                id="visitor-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your note, job offer, or inquiries..."
                required
                rows={4}
                className={`w-full border focus:border-sky-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all resize-none ${
                  isDark 
                    ? 'bg-slate-950 border-slate-850 text-white focus:ring-sky-500/20' 
                    : 'bg-slate-50 border-slate-200 text-slate-800 focus:ring-sky-100'
                }`}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-sky-400 to-indigo-500 hover:from-sky-500 hover:to-indigo-600 text-white font-bold text-sm py-3 px-6 rounded-xl shadow-xs hover:shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send Message
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
