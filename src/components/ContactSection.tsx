import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { playClickSound } from '../utils/audio';
import { 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  Send, 
  CheckCircle, 
  MessageSquare, 
  Inbox, 
  Trash2, 
  X, 
  User, 
  Tag, 
  Clock 
} from 'lucide-react';

interface StoredMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [storedMessages, setStoredMessages] = useState<StoredMessage[]>([]);
  const [showInboxModal, setShowInboxModal] = useState(false);

  // Load stored messages from localStorage on component mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('vaishnavi_portfolio_messages');
      if (saved) {
        setStoredMessages(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Error loading messages from localStorage:', e);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    playClickSound();

    const newMessage: StoredMessage = {
      id: Date.now().toString(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim() || 'General Inquiry',
      message: formData.message.trim(),
      date: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    const updated = [newMessage, ...storedMessages];
    setStoredMessages(updated);
    try {
      localStorage.setItem('vaishnavi_portfolio_messages', JSON.stringify(updated));
    } catch (err) {
      console.error('Error saving to localStorage:', err);
    }

    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  const handleDeleteMessage = (id: string) => {
    playClickSound();
    const filtered = storedMessages.filter(m => m.id !== id);
    setStoredMessages(filtered);
    localStorage.setItem('vaishnavi_portfolio_messages', JSON.stringify(filtered));
  };

  const handleClearAll = () => {
    playClickSound();
    if (window.confirm('Are you sure you want to clear all stored messages?')) {
      setStoredMessages([]);
      localStorage.removeItem('vaishnavi_portfolio_messages');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-10 text-slate-800"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* DIRECT CONTACT CHANNELS COLUMN */}
        <div className="lg:col-span-5 space-y-6 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
          <div className="space-y-2">
            <h3 className="text-xl font-extrabold uppercase tracking-wider text-blue-900">
              Direct Contact Details
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Feel free to reach out directly via email or mobile phone, or connect on LinkedIn and GitHub.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {/* Email */}
            <a 
              href="mailto:gudevaishnavi02@gmail.com"
              onClick={playClickSound}
              className="flex items-center gap-3.5 p-4 bg-slate-50 border border-slate-200 rounded-2xl hover:border-blue-300 hover:bg-blue-50/50 transition duration-200 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center group-hover:bg-blue-100 transition shrink-0 border border-slate-200 shadow-2xs">
                <Mail className="w-5 h-5 text-blue-700" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono font-bold text-slate-500 block uppercase tracking-wider">Email</span>
                <span className="text-sm font-sans text-slate-900 font-bold block truncate group-hover:text-blue-700 transition">
                  gudevaishnavi02@gmail.com
                </span>
              </div>
            </a>

            {/* Phone */}
            <a 
              href="tel:7671883975"
              onClick={playClickSound}
              className="flex items-center gap-3.5 p-4 bg-slate-50 border border-slate-200 rounded-2xl hover:border-blue-300 hover:bg-blue-50/50 transition duration-200 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center group-hover:bg-blue-100 transition shrink-0 border border-slate-200 shadow-2xs">
                <Phone className="w-5 h-5 text-blue-700" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono font-bold text-slate-500 block uppercase tracking-wider">Mobile</span>
                <span className="text-sm font-sans text-slate-900 font-bold block truncate group-hover:text-blue-700 transition">
                  +91 76718 83975
                </span>
              </div>
            </a>

            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/gude-vaishnavi-a55ba23b6"
              target="_blank" 
              rel="noopener noreferrer"
              onClick={playClickSound}
              className="flex items-center gap-3.5 p-4 bg-slate-50 border border-slate-200 rounded-2xl hover:border-blue-300 hover:bg-blue-50/50 transition duration-200 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center group-hover:bg-blue-100 transition shrink-0 border border-slate-200 shadow-2xs">
                <Linkedin className="w-5 h-5 text-blue-700" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono font-bold text-slate-500 block uppercase tracking-wider">LinkedIn</span>
                <span className="text-sm font-sans text-slate-900 font-bold block truncate group-hover:text-blue-700 transition">
                  gude-vaishnavi-a55ba23b6
                </span>
              </div>
            </a>

            {/* GitHub */}
            <a 
              href="https://github.com/gudevaishnavi02-wq"
              target="_blank" 
              rel="noopener noreferrer"
              onClick={playClickSound}
              className="flex items-center gap-3.5 p-4 bg-slate-50 border border-slate-200 rounded-2xl hover:border-blue-300 hover:bg-blue-50/50 transition duration-200 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center group-hover:bg-blue-100 transition shrink-0 border border-slate-200 shadow-2xs">
                <Github className="w-5 h-5 text-blue-700" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono font-bold text-slate-500 block uppercase tracking-wider">GitHub</span>
                <span className="text-sm font-sans text-slate-900 font-bold block truncate group-hover:text-blue-700 transition">
                  gudevaishnavi02-wq
                </span>
              </div>
            </a>
          </div>

          {/* INBOX MODAL TRIGGER BUTTON */}
          <div className="pt-4 border-t border-slate-200">
            <button
              onClick={() => { playClickSound(); setShowInboxModal(true); }}
              className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-blue-700 font-bold text-xs uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Inbox className="w-4 h-4 text-blue-700" />
              <span>View Received Messages ({storedMessages.length})</span>
            </button>
          </div>
        </div>

        {/* INTERACTIVE MESSAGE BOX FORM COLUMN */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-2 border-b border-slate-200 pb-4">
            <h3 className="text-xl font-extrabold uppercase tracking-wider text-blue-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-700" />
              Send a Message
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Fill out the form below to send a message directly.
            </p>
          </div>

          {/* SUCCESS BANNER */}
          {submitted && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-2xl flex items-center gap-3 text-xs sm:text-sm"
            >
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <span className="font-bold block">Message Sent Successfully!</span>
                <span className="text-xs text-emerald-700">Thank you for getting in touch. Your message has been saved in the portfolio log.</span>
              </div>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-slate-700 block">Your Name *</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-slate-700 block">Your Email *</label>
                <input 
                  type="email" 
                  required
                  placeholder="e.g. john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold text-slate-700 block">Subject</label>
              <input 
                type="text" 
                placeholder="e.g. Hiring / Project Inquiry"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold text-slate-700 block">Message *</label>
              <textarea 
                required
                rows={4}
                placeholder="Write your message here..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm uppercase tracking-widest rounded-xl transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <Send className="w-4 h-4 text-white" />
              <span>Send Message</span>
            </button>
          </form>
        </div>

      </div>

      {/* RECEIVED MESSAGES INBOX MODAL */}
      <AnimatePresence>
        {showInboxModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[85vh] flex flex-col space-y-6 shadow-2xl relative"
            >
              {/* MODAL HEADER */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 shrink-0">
                <div className="flex items-center gap-2.5">
                  <Inbox className="w-5 h-5 text-blue-700" />
                  <h3 className="text-lg font-bold text-slate-900">
                    Received Messages ({storedMessages.length})
                  </h3>
                </div>
                <button
                  onClick={() => { playClickSound(); setShowInboxModal(false); }}
                  className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* MESSAGES LIST */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                {storedMessages.length === 0 ? (
                  <div className="text-center py-12 space-y-2 text-slate-500">
                    <MessageSquare className="w-10 h-10 mx-auto text-slate-300" />
                    <p className="text-sm font-semibold">No messages received yet.</p>
                    <p className="text-xs text-slate-400">Messages submitted using the contact form will appear here.</p>
                  </div>
                ) : (
                  storedMessages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-3 relative group"
                    >
                      <div className="flex items-start justify-between gap-2 border-b border-slate-200 pb-2.5">
                        <div className="space-y-0.5">
                          <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-blue-700" />
                            {msg.name}
                          </span>
                          <span className="text-xs text-blue-700 font-mono block">
                            {msg.email}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {msg.date}
                          </span>
                          <button
                            onClick={() => handleDeleteMessage(msg.id)}
                            title="Delete Message"
                            className="p-1 text-slate-400 hover:text-rose-600 transition cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                          <Tag className="w-3 h-3 text-blue-700" />
                          Subject: {msg.subject}
                        </span>
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed bg-white p-3 rounded-xl border border-slate-200 font-medium">
                          {msg.message}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* MODAL FOOTER ACTIONS */}
              {storedMessages.length > 0 && (
                <div className="pt-3 border-t border-slate-200 flex justify-between items-center shrink-0">
                  <button
                    onClick={handleClearAll}
                    className="text-xs text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All Messages</span>
                  </button>

                  <button
                    onClick={() => { playClickSound(); setShowInboxModal(false); }}
                    className="px-4 py-2 bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
                  >
                    Close Inbox
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
