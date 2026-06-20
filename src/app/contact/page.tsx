"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, MessageSquare, Clock, ArrowRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay }} className={className}>{children}</motion.div>;
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", serviceType: "", message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-20">
        <div className="container-main max-w-xl mx-auto text-center">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <div className="w-20 h-20 rounded-full bg-accent-50 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-accent-500" />
            </div>
            <h1 className="heading-lg text-navy-800 mb-4">Message Sent!</h1>
            <p className="text-muted mb-8">Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 gradient-primary text-white rounded-full font-semibold">
              Back to Home <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="pt-32 pb-16 gradient-hero relative overflow-hidden isolate">
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <h1 className="heading-xl text-white mb-4">Get in Touch</h1>
            <p className="text-lg text-white/70">Have questions? Book a consultation or send us a message. We&apos;re here to help you achieve your dreams.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <FadeIn>
                <h2 className="heading-lg text-navy-800 mb-6">Let&apos;s Connect</h2>
                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-navy-50 text-navy-600 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-800 text-sm">Email Us</p>
                      <a href="mailto:hello@careercoachij.com" className="text-sm text-muted hover:text-accent-500 transition-colors">hello@careercoachij.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-navy-50 text-navy-600 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-800 text-sm">Call Us</p>
                      <a href="tel:+919876543210" className="text-sm text-muted hover:text-accent-500 transition-colors">+91 98765 43210</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-navy-50 text-navy-600 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-800 text-sm">Working Hours</p>
                      <p className="text-sm text-muted">Mon - Sat: 10:00 AM - 7:00 PM IST</p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp */}
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-3 bg-green-50 border border-green-200 rounded-xl hover:bg-green-100 transition-colors mb-6"
                >
                  <MessageSquare className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-sm font-semibold text-green-800">Chat on WhatsApp</p>
                    <p className="text-xs text-green-600">Quick replies, usually within 1 hour</p>
                  </div>
                </a>

                <div className="bg-surface rounded-2xl p-6 border border-border">
                  <h3 className="font-heading font-semibold text-navy-800 mb-3 text-sm">Follow us on Instagram</h3>
                  <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer"
                    className="text-accent-500 hover:text-accent-600 font-semibold text-sm transition-colors">
                    @career_coachij →
                  </a>
                  <p className="text-xs text-muted mt-1">22K+ followers • Daily tips & updates</p>
                </div>
              </FadeIn>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <FadeIn delay={0.2}>
                <div className="bg-surface rounded-2xl p-8 border border-border">
                  <h3 className="heading-md text-navy-800 mb-6">Send Us a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">Full Name *</label>
                        <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Your name"
                          className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">Email *</label>
                        <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="your@email.com"
                          className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">Phone Number</label>
                        <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">Service Type *</label>
                        <select required value={formData.serviceType} onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                          className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy-400">
                          <option value="">Select service</option>
                          <option value="Germany Migration">Germany Migration</option>
                          <option value="Career Guidance">Career Guidance</option>
                          <option value="Coach Certification">Coach Certification</option>
                          <option value="Scholarship Help">Scholarship Help</option>
                          <option value="MBBS Abroad">MBBS Abroad</option>
                          <option value="General Inquiry">General Inquiry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">Your Message *</label>
                      <textarea required rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us how we can help you..."
                        className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400 resize-none" />
                    </div>

                    <button type="submit" className="w-full py-3.5 gradient-primary text-white rounded-xl font-semibold text-base hover:shadow-lg transition-all flex items-center justify-center gap-2">
                      <Send className="w-5 h-5" /> Send Message
                    </button>

                    <p className="text-xs text-muted text-center">We typically respond within 24 hours.</p>
                  </form>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
