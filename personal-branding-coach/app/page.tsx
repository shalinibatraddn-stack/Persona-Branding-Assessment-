"use client";

import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! Shalini will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Shalini
              </h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a
                  href="#home"
                  className="text-gray-700 hover:text-purple-600 transition-colors px-3 py-2 text-sm font-medium"
                >
                  Home
                </a>
                <a
                  href="#about"
                  className="text-gray-700 hover:text-purple-600 transition-colors px-3 py-2 text-sm font-medium"
                >
                  About
                </a>
                <a
                  href="#services"
                  className="text-gray-700 hover:text-purple-600 transition-colors px-3 py-2 text-sm font-medium"
                >
                  Services
                </a>
                <a
                  href="#contact"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all"
                >
                  Contact
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Build Your
              <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Personal Brand
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Transform your LinkedIn presence and career trajectory with expert
              personal branding coaching
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105"
              >
                Get Started
              </a>
              <a
                href="#services"
                className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold border-2 border-purple-600 hover:bg-purple-50 transition-all"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                500+
              </div>
              <div className="text-gray-600 font-medium">Clients Coached</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                10+
              </div>
              <div className="text-gray-600 font-medium">Years Experience</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                95%
              </div>
              <div className="text-gray-600 font-medium">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                About Shalini
              </h2>
              <div className="space-y-4 text-gray-700 text-lg">
                <p>
                  With over a decade of experience in personal branding and
                  career development, Shalini has helped hundreds of
                  professionals transform their LinkedIn presence and accelerate
                  their careers.
                </p>
                <p>
                  As a certified personal branding coach and LinkedIn
                  optimization specialist, Shalini combines strategic thinking
                  with practical execution to help clients stand out in their
                  industries.
                </p>
                <p>
                  Her approach focuses on authenticity, strategic positioning,
                  and measurable results, ensuring that every client builds a
                  personal brand that truly reflects their unique value
                  proposition.
                </p>
              </div>
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Expertise
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">LinkedIn Optimization</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">Personal Branding</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">Career Strategy</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">Content Strategy</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">Executive Coaching</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">Thought Leadership</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl p-8 lg:p-12">
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Why Choose Me?
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 mt-1">
                      ✓
                    </div>
                    <span className="text-gray-700">
                      Personalized coaching tailored to your unique goals
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 mt-1">
                      ✓
                    </div>
                    <span className="text-gray-700">
                      Proven strategies that deliver measurable results
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 mt-1">
                      ✓
                    </div>
                    <span className="text-gray-700">
                      Ongoing support throughout your branding journey
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 mt-1">
                      ✓
                    </div>
                    <span className="text-gray-700">
                      Industry insights and best practices
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive personal branding solutions designed to elevate your
              professional presence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-4">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                LinkedIn Profile Optimization
              </h3>
              <p className="text-gray-700 mb-4">
                Transform your LinkedIn profile into a powerful personal brand
                asset that attracts opportunities and connections.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Profile audit and analysis</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Headline and summary optimization</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Experience section enhancement</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Skills and endorsements strategy</span>
                </li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-4">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Personal Branding Strategy
              </h3>
              <p className="text-gray-700 mb-4">
                Develop a comprehensive personal brand strategy that aligns with
                your career goals and authentic self.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Brand positioning and messaging</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Target audience identification</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Unique value proposition development</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Brand consistency across platforms</span>
                </li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-4">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Content Strategy & Creation
              </h3>
              <p className="text-gray-700 mb-4">
                Build thought leadership through strategic content that
                showcases your expertise and engages your audience.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Content calendar development</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Post templates and frameworks</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Engagement strategies</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Analytics and optimization</span>
                </li>
              </ul>
            </div>

            {/* Service 4 */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-4">
                4
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Career Transition Coaching
              </h3>
              <p className="text-gray-700 mb-4">
                Navigate career transitions with confidence through strategic
                personal branding and positioning.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Career goal clarification</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Industry repositioning strategy</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Networking and outreach plans</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Interview preparation</span>
                </li>
              </ul>
            </div>

            {/* Service 5 */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-4">
                5
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Executive Presence Coaching
              </h3>
              <p className="text-gray-700 mb-4">
                Develop the executive presence and leadership brand needed to
                advance to senior roles.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Leadership brand development</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Communication skills enhancement</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Visibility and influence strategies</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>C-suite positioning</span>
                </li>
              </ul>
            </div>

            {/* Service 6 */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-4">
                6
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Group Workshops & Training
              </h3>
              <p className="text-gray-700 mb-4">
                Empower teams and organizations with personal branding workshops
                and training programs.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Corporate training sessions</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>LinkedIn masterclasses</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Personal branding workshops</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Customized team programs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Client Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              See how personal branding has transformed careers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-purple-600 text-4xl mb-4">"</div>
              <p className="text-gray-700 mb-6">
                Shalini helped me completely transform my LinkedIn profile. Within
                3 months, I received multiple job offers and doubled my network
                connections. Her strategic approach is invaluable!
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  RS
                </div>
                <div>
                  <div className="font-bold text-gray-900">Rajesh Sharma</div>
                  <div className="text-gray-600 text-sm">Senior Manager, Tech</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-purple-600 text-4xl mb-4">"</div>
              <p className="text-gray-700 mb-6">
                The personal branding strategy Shalini developed for me was a
                game-changer. I went from being invisible to becoming a recognized
                thought leader in my industry.
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  PK
                </div>
                <div>
                  <div className="font-bold text-gray-900">Priya Kumar</div>
                  <div className="text-gray-600 text-sm">
                    Marketing Director
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-purple-600 text-4xl mb-4">"</div>
              <p className="text-gray-700 mb-6">
                Working with Shalini was the best investment in my career. Her
                coaching helped me land my dream role and establish myself as an
                industry expert.
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  AM
                </div>
                <div>
                  <div className="font-bold text-gray-900">Amit Mehta</div>
                  <div className="text-gray-600 text-sm">VP of Operations</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Let&apos;s Build Your Brand
            </h2>
            <p className="text-xl text-gray-600">
              Ready to take your personal brand to the next level? Get in touch
              today.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Tell me about your personal branding goals..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105"
              >
                Send Message
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center md:text-left">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                  <p className="text-gray-600">contact@shalini-coaching.com</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">LinkedIn</h3>
                  <p className="text-gray-600">linkedin.com/in/shalini-coach</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
                Shalini
              </h3>
              <p className="text-gray-400">
                Personal Branding Coach helping professionals build powerful
                personal brands and accelerate their careers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#home" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li>LinkedIn</li>
                <li>Twitter</li>
                <li>Instagram</li>
                <li>Facebook</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>
              &copy; {new Date().getFullYear()} Shalini Personal Branding Coach.
              All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
