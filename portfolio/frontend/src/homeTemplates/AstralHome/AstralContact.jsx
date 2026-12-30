import React, { useState } from 'react';
import { AstralSectionBackground } from './AstralSectionBackground';
import { AstralRegionTitle } from './AstralRegionTitle';
import { HiMail, HiLocationMarker, HiClock, HiCheckCircle, HiPaperAirplane, HiSparkles } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import api from '../../services/api';
import toast from 'react-hot-toast';

export const AstralContact = ({ profile, backgroundConfig, arrivalState = 'settled' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/contacts', formData);
      setSubmitted(true);
      toast.success('MESSAGE DELIVERED SUCCESSFULLY');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      toast.error('Failed to deliver message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AstralSectionBackground section="contact" config={backgroundConfig}>
      <div id="contact" className={`py-24 relative overflow-hidden astral-contact-scene astral-region astral-region--${arrivalState}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          {/* Reusable Region Title Component */}
          <AstralRegionTitle
            badgeIcon={HiSparkles}
            badgeText="Contact Portal"
            titlePrefix="Begin a New"
            titleHighlight="Adventure"
            arrivalState={arrivalState}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Contact Info Panel */}
            <div className="lg:col-span-5 space-y-6" data-astral-arrival="panel">
              <div className="astral-glass-panel p-6 sm:p-8 rounded-3xl space-y-6 border-2 border-amber-500/30 shadow-2xl">
                <h3 className="font-display font-bold text-2xl text-slate-100 flex items-center gap-2.5">
                  <HiMail className="w-6 h-6 text-amber-400" />
                  <span>Get In Touch</span>
                </h3>

                <div className="space-y-4 text-sm text-slate-300">
                  <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
                    <div className="p-2.5 rounded-xl bg-purple-950 border border-amber-500/30 text-amber-400 shrink-0">
                      <HiMail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email</p>
                      <p className="font-medium text-slate-100 text-xs sm:text-sm">{profile?.email || 'mushrafmohamed.dev@gmail.com'}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
                    <div className="p-2.5 rounded-xl bg-purple-950 border border-amber-500/30 text-purple-400 shrink-0">
                      <HiLocationMarker className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Location</p>
                      <p className="font-medium text-slate-100 text-xs sm:text-sm">{profile?.location || 'Colombo, Sri Lanka'}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
                    <div className="p-2.5 rounded-xl bg-purple-950 border border-amber-500/30 text-cyan-400 shrink-0">
                      <HiClock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Response Time</p>
                      <p className="font-medium text-slate-100 text-xs sm:text-sm">Usually within 24 Hours</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="pt-4 border-t border-slate-800 flex items-center gap-3">
                  {profile?.socialLinks?.github && (
                    <a
                      href={profile.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-amber-400 hover:border-amber-400 transition-colors shadow-md"
                      title="GitHub"
                    >
                      <FaGithub className="w-5 h-5" />
                    </a>
                  )}
                  {profile?.socialLinks?.linkedin && (
                    <a
                      href={profile.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-amber-400 hover:border-amber-400 transition-colors shadow-md"
                      title="LinkedIn"
                    >
                      <FaLinkedin className="w-5 h-5" />
                    </a>
                  )}
                  {profile?.socialLinks?.twitter && (
                    <a
                      href={profile.socialLinks.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-amber-400 hover:border-amber-400 transition-colors shadow-md"
                      title="Twitter / X"
                    >
                      <FaTwitter className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form Portal */}
            <div className="lg:col-span-7" data-astral-arrival="primary">
              <div className="astral-glass-panel p-6 sm:p-10 rounded-3xl border-2 border-amber-500/40 shadow-2xl relative">
                
                {/* Floating Crystals accents */}
                <div className="absolute -top-3 -right-3 w-6 h-9 bg-gradient-to-b from-amber-300 to-purple-600 clip-crystal shadow-lg shadow-amber-500/40 animate-bounce" style={{ animationDuration: '4s' }} />

                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 animate-bounce shadow-xl">
                      <HiCheckCircle className="w-10 h-10" />
                    </div>
                    <h4 className="font-display font-bold text-2xl text-slate-100">MESSAGE DELIVERED SUCCESSFULLY</h4>
                    <p className="text-sm text-slate-300 max-w-md mx-auto">
                      Thank you for reaching out. Your message has been transmitted through the Astral portal. I will get back to you shortly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-4 px-6 py-2.5 rounded-full bg-purple-900/60 border border-amber-400 text-amber-300 font-bold text-xs hover:bg-purple-800 transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-amber-300 uppercase tracking-wide">Your Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-700 text-slate-100 text-sm focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all placeholder:text-slate-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-amber-300 uppercase tracking-wide">Your Email *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-700 text-slate-100 text-sm focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all placeholder:text-slate-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-amber-300 uppercase tracking-wide">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Project Inquiry / Job Opportunity"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-700 text-slate-100 text-sm focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all placeholder:text-slate-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-amber-300 uppercase tracking-wide">Message *</label>
                      <textarea
                        name="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe your project or message..."
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-700 text-slate-100 text-sm focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all placeholder:text-slate-500 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 text-white font-bold text-sm tracking-wide shadow-xl shadow-purple-900/50 hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 border border-amber-400/40 disabled:opacity-50 cursor-pointer"
                    >
                      {loading ? (
                        <span>Transmitting Message...</span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <HiPaperAirplane className="w-4 h-4 text-amber-300 rotate-90" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </AstralSectionBackground>
  );
};
