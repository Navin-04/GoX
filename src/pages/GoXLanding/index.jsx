import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const GoXLanding = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Live Chat Widget (e.g., Intercom, Tawk.to, or custom)
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://embed.tawk.to/xxxxxxxxx/default'; // Replace with your live chat widget src
    script.async = true;
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const features = [
    {
      title: "Live Visual & Audio Cues",
      description: "The only platform providing real-time non-verbal communication analysis during virtual meetings",
      icon: "Eye",
      color: "from-primary to-secondary"
    },
    {
      title: "Physiological Data Tracking",
      description: "Monitor heart rate, respiration rate, and stress levels for comprehensive candidate assessment",
      icon: "Activity",
      color: "from-accent to-warning"
    },
    {
      title: "Instant AI Summaries",
      description: "Generate comprehensive interview summaries and insights powered by advanced AI technology",
      icon: "Zap",
      color: "from-success to-primary"
    },
    {
      title: "Universal Platform Integration",
      description: "Seamless integration with Zoom, Microsoft Teams, and Google Meet for effortless workflow",
      icon: "Video",
      color: "from-secondary to-accent"
    }
  ];

  const integrations = [
    { name: "Zoom", icon: "Video" },
    { name: "Microsoft Teams", icon: "Users" },
    { name: "Google Meet", icon: "Globe" }
  ];

  const stats = [
    { number: "95%", label: "Accuracy Rate", description: "Non-verbal cue detection" },
    { number: "50%", label: "Time Saved", description: "Interview processing" },
    { number: "130+", label: "Languages", description: "Global support via HumAIn" },
    { number: "99.9%", label: "Uptime", description: "Enterprise reliability" }
  ];

  return (
  <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md border-b border-border' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-glow-primary">
                <Icon name="Brain" size={24} className="text-background" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground tracking-tight">
                  Go-X
                </span>
                <span className="text-xs text-text-secondary font-mono -mt-1">
                  by TensorGo
                </span>
              </div>
            </motion.div>

            <div className="hidden md:flex items-center space-x-8">
              <span className="text-text-secondary text-base font-medium">Scroll to explore us</span>
            </div>

            <div className="flex items-center space-x-4">
              <Link to="/dashboard">
                <Button className="bg-gradient-to-r from-primary to-secondary text-background hover:shadow-glow-primary">
                  Launch Platform
                  <Icon name="ArrowRight" size={16} className="ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
      {/* Hero Section - TensorGo Go-X Style */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 bg-gradient-to-br from-[#0a0a23] via-[#1a1a40] to-[#23235b]">
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-[#0ff] bg-opacity-10 border border-[#0ff] rounded-full text-[#0ff] text-sm font-semibold tracking-wide">
              TensorGo's Flagship AI Product
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            <span className="block text-white">AI-Powered</span>
            <span className="block bg-gradient-to-r from-[#0ff] via-[#7c3aed] to-[#f87171] bg-clip-text text-transparent">Virtual Meeting</span>
            <span className="block text-white">Insights</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 mb-10">
            The only platform that decodes non-verbal cues, generates instant summaries, and tracks physiological data in real-time during virtual meetings. Experience live visual and audio cues like never before.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/dashboard">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-[#0ff] to-[#7c3aed] text-white font-bold px-8 py-4 shadow-lg hover:scale-105 transition-transform"
              >
                Start Free Trial
                <Icon name="Zap" size={20} className="ml-2" />
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-[#0ff] text-[#0ff] hover:bg-[#0ff] hover:text-white font-bold px-8 py-4"
            >
              Watch Demo
              <Icon name="Play" size={20} className="ml-2" />
            </Button>
          </div>
        </div>
        {/* Subtle animated glow elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-[#0ff] opacity-20 rounded-full blur-2xl animate-pulse" />
          <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-[#7c3aed] opacity-20 rounded-full blur-2xl animate-pulse" />
        </div>
      </section>
        {/* Workflow/Architecture Showcase Section */}
        <section className="py-24 bg-gradient-to-br from-[#23235b]/60 to-[#0a0a23]/80 relative">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center space-y-6 mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">How Go-X Works</h2>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                Experience the seamless workflow from meeting start to actionable insights, powered by advanced AI and physiological analytics.
              </p>
            </motion.div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-12">
              {/* Step 1 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-4 shadow-glow-primary">
                  <Icon name="Video" size={32} className="text-background" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Start Virtual Meeting</h3>
                <p className="text-text-secondary">Connect with your team or candidates using your favorite platform.</p>
              </motion.div>
              {/* Arrow */}
              <div className="hidden md:block">
                <Icon name="ArrowRight" size={40} className="text-primary" />
              </div>
              {/* Step 2 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center mb-4 shadow-glow-accent">
                  <Icon name="Eye" size={32} className="text-background" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Real-Time Analysis</h3>
                <p className="text-text-secondary">AI decodes non-verbal cues, tracks physiological data, and monitors engagement live.</p>
              </motion.div>
              {/* Arrow */}
              <div className="hidden md:block">
                <Icon name="ArrowRight" size={40} className="text-primary" />
              </div>
              {/* Step 3 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-success to-secondary rounded-xl flex items-center justify-center mb-4 shadow-glow-success">
                  <Icon name="Zap" size={32} className="text-background" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Instant AI Insights</h3>
                <p className="text-text-secondary">Receive actionable summaries and recommendations to improve outcomes.</p>
              </motion.div>
            </div>
          </div>
        </section>
        {/* Customer Reviews/Testimonials Section */}
        <section className="py-24 bg-gradient-to-br from-[#0a0a23]/80 to-[#23235b]/60 relative">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center space-y-6 mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">What Our Customers Say</h2>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                Trusted by professionals and enterprises worldwide for transforming virtual meetings and interviews.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Testimonial 1 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-card/60 border border-border rounded-2xl p-8 shadow-lg flex flex-col items-center text-center"
              >
                <Icon name="User" size={40} className="text-primary mb-4" />
                <p className="text-lg text-foreground mb-4">“Go-X has revolutionized our interview process. The AI insights are spot-on and save us hours every week.”</p>
                <span className="font-semibold text-primary">Alex Thompson</span>
                <span className="text-text-secondary text-sm">Lead Recruiter, TechNova</span>
              </motion.div>
              {/* Testimonial 2 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-card/60 border border-border rounded-2xl p-8 shadow-lg flex flex-col items-center text-center"
              >
                <Icon name="User" size={40} className="text-success mb-4" />
                <p className="text-lg text-foreground mb-4">“The real-time analytics and summaries help us make better decisions, faster. Highly recommended!”</p>
                <span className="font-semibold text-success">Priya Mehta</span>
                <span className="text-text-secondary text-sm">HR Manager, FinEdge</span>
              </motion.div>
              {/* Testimonial 3 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-card/60 border border-border rounded-2xl p-8 shadow-lg flex flex-col items-center text-center"
              >
                <Icon name="User" size={40} className="text-accent mb-4" />
                <p className="text-lg text-foreground mb-4">“Go-X is a game changer for remote teams. The engagement and emotion tracking is incredibly useful.”</p>
                <span className="font-semibold text-accent">Michael Chen</span>
                <span className="text-text-secondary text-sm">Product Lead, CloudSync</span>
              </motion.div>
            </div>
          </div>
        </section>
      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-6 mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Revolutionary Features
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Go-X combines cutting-edge AI technology with physiological monitoring 
              to provide unprecedented insights into virtual interactions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {features?.map((feature, index) => (
              <motion.div
                key={feature?.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature?.color} rounded-xl flex items-center justify-center group-hover:shadow-glow transition-all duration-300`}>
                    <Icon name={feature?.icon} size={28} className="text-background" />
                  </div>
                  <div className="flex-1 space-y-3">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {feature?.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {feature?.description}
                    </p>
                  </div>
                </div>
                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
            {/* Eye Gaze Tracking Feature */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: features.length * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                  <Icon name="Eye" size={28} className="text-background" />
                </div>
                <div className="flex-1 space-y-3">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    Focus Analytics with Eye Gaze Tracking
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    Real-time attention insights for meetings. Improve engagement and decision-making with focus analytics.
                  </p>
                </div>
              </div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
            {/* Emotions & Head Pose Feature */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (features.length + 1) * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-primary rounded-xl flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                  <Icon name="Smile" size={28} className="text-background" />
                </div>
                <div className="flex-1 space-y-3">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    Emotions & Head Pose
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    Analyze emotions and head movements with AI. Enhance engagement and decisions using expressive analytics.
                  </p>
                </div>
              </div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          </div>
        </div>
      </section>
      {/* Stats Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-6 mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Proven Results
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Trusted by enterprises worldwide for mission-critical recruitment and collaboration
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats?.map((stat, index) => (
              <motion.div
                key={stat?.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center space-y-2"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {stat?.number}
                </div>
                <div className="text-lg font-semibold text-foreground">
                  {stat?.label}
                </div>
                <div className="text-text-secondary text-sm">
                  {stat?.description}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
        {/* Trust/Awards Section */}
        <section className="py-20 bg-gradient-to-br from-[#23235b]/40 to-[#0a0a23]/60 relative">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Trusted by Industry Leaders</h2>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Our Collaborators</h2>
            <div className="flex flex-wrap items-center justify-center gap-8 mb-8">
              <div className="flex flex-col items-center">
                <Icon name="Award" size={36} className="text-success mb-2" />
                <span className="font-semibold text-success">AI Innovation Award 2025</span>
              </div>
              <div className="flex flex-col items-center">
                <Icon name="ShieldCheck" size={36} className="text-primary mb-2" />
                <span className="font-semibold text-primary">Enterprise Security Certified</span>
              </div>
              <div className="flex flex-col items-center">
                <Icon name="Users" size={36} className="text-accent mb-2" />
                <span className="font-semibold text-accent">Global Partner Network</span>
              </div>
              <div className="flex flex-col items-center">
                <Icon name="Star" size={36} className="text-warning mb-2" />
                <span className="font-semibold text-warning">Top Rated SaaS 2025</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-8">
              <div className="flex flex-col items-center">
                <a href="https://www.amazon.com" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
                  <Icon name="ShoppingCart" size={32} className="text-primary mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-xs text-primary font-semibold group-hover:underline">Amazon</span>
                </a>
              </div>
              <div className="flex flex-col items-center">
                <a href="https://niveda.com" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
                  <Icon name="Sparkle" size={32} className="text-accent mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-xs text-accent font-semibold group-hover:underline">Niveda</span>
                </a>
              </div>
              <div className="flex flex-col items-center">
                <a href="https://greengold.com" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
                  <Icon name="Leaf" size={32} className="text-green-500 mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-xs text-green-500 font-semibold group-hover:underline">Green Gold</span>
                </a>
              </div>
              <div className="flex flex-col items-center">
                <a href="https://talsmart.com" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
                  <Icon name="Lightbulb" size={32} className="text-warning mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-xs text-warning font-semibold group-hover:underline">Talsmart</span>
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* FAQ Section */}
        <section className="py-20 bg-gradient-to-br from-[#0a0a23]/60 to-[#23235b]/40 relative">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-8">
              <div className="bg-card/60 border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold text-primary mb-2">How does Go-X analyze non-verbal cues?</h3>
                <p className="text-text-secondary">Go-X uses advanced computer vision and AI models to detect and interpret facial expressions, gestures, and physiological signals in real time.</p>
              </div>
              <div className="bg-card/60 border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold text-primary mb-2">Is my data secure with Go-X?</h3>
                <p className="text-text-secondary">Absolutely. Go-X is enterprise security certified and all data is encrypted end-to-end, meeting global compliance standards.</p>
              </div>
              <div className="bg-card/60 border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold text-primary mb-2">Can I integrate Go-X with my existing meeting platform?</h3>
                <p className="text-text-secondary">Yes! Go-X works seamlessly with Zoom, Microsoft Teams, Google Meet, and more.</p>
              </div>
              <div className="bg-card/60 border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold text-primary mb-2">Is there a free trial available?</h3>
                <p className="text-text-secondary">You can start a free trial anytime and experience all premium features with no commitment.</p>
              </div>
            </div>
          </div>
        </section>
          {/* Case Studies Section */}
          <section className="py-24 bg-gradient-to-br from-[#23235b]/60 to-[#0a0a23]/80 relative">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Case Studies</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-card/60 border border-border rounded-2xl p-8 shadow-lg flex flex-col">
                  <h3 className="text-xl font-bold text-primary mb-2">TechNova: 30% Faster Hiring</h3>
                  <p className="text-text-secondary mb-4">TechNova used Go-X to streamline their interview process, reducing time-to-hire by 30% and improving candidate experience.</p>
                  <ul className="list-disc pl-5 text-text-secondary mb-2">
                    <li>Automated interview summaries</li>
                    <li>Real-time engagement analytics</li>
                    <li>Seamless integration with Zoom</li>
                  </ul>
                  <span className="text-xs text-success font-semibold">Result: 30% faster hiring, 2x candidate satisfaction</span>
                </div>
                <div className="bg-card/60 border border-border rounded-2xl p-8 shadow-lg flex flex-col">
                  <h3 className="text-xl font-bold text-accent mb-2">FinEdge: Data-Driven Decisions</h3>
                  <p className="text-text-secondary mb-4">FinEdge leveraged Go-X analytics to make smarter hiring decisions, increasing retention and reducing bias.</p>
                  <ul className="list-disc pl-5 text-text-secondary mb-2">
                    <li>Emotion and head pose analysis</li>
                    <li>Bias reduction tools</li>
                    <li>Customizable reporting</li>
                  </ul>
                  <span className="text-xs text-accent font-semibold">Result: 15% higher retention, 40% less bias</span>
                </div>
              </div>
            </div>
          </section>
            {/* Comparison Table Section */}
            <section className="py-20 bg-gradient-to-br from-[#0a0a23]/80 to-[#23235b]/60 relative">
              <div className="max-w-5xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Go-X vs. Competitors</h2>
                <div className="overflow-x-auto">
                  <table className="min-w-full bg-card/80 border border-border rounded-xl">
                    <thead>
                      <tr className="bg-primary/10">
                        <th className="px-6 py-4 text-left text-lg font-semibold text-primary">Feature</th>
                        <th className="px-6 py-4 text-center text-lg font-semibold text-success">Go-X</th>
                        <th className="px-6 py-4 text-center text-lg font-semibold text-text-secondary">Competitor A</th>
                        <th className="px-6 py-4 text-center text-lg font-semibold text-text-secondary">Competitor B</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-6 py-4 font-medium">Real-Time Non-Verbal Analysis</td>
                        <td className="px-6 py-4 text-center text-success font-bold">✔</td>
                        <td className="px-6 py-4 text-center">✖</td>
                        <td className="px-6 py-4 text-center">✖</td>
                      </tr>
                      <tr className="bg-background/60">
                        <td className="px-6 py-4 font-medium">Physiological Data Tracking</td>
                        <td className="px-6 py-4 text-center text-success font-bold">✔</td>
                        <td className="px-6 py-4 text-center">✖</td>
                        <td className="px-6 py-4 text-center">✖</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 font-medium">Instant AI Summaries</td>
                        <td className="px-6 py-4 text-center text-success font-bold">✔</td>
                        <td className="px-6 py-4 text-center">Limited</td>
                        <td className="px-6 py-4 text-center">✖</td>
                      </tr>
                      <tr className="bg-background/60">
                        <td className="px-6 py-4 font-medium">Platform Integrations</td>
                        <td className="px-6 py-4 text-center text-success font-bold">✔</td>
                        <td className="px-6 py-4 text-center">Limited</td>
                        <td className="px-6 py-4 text-center">Limited</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 font-medium">Security & Compliance</td>
                        <td className="px-6 py-4 text-center text-success font-bold">✔</td>
                        <td className="px-6 py-4 text-center">✔</td>
                        <td className="px-6 py-4 text-center">Limited</td>
                      </tr>
                      <tr className="bg-background/60">
                        <td className="px-6 py-4 font-medium">Customer Satisfaction</td>
                        <td className="px-6 py-4 text-center text-success font-bold">4.9/5</td>
                        <td className="px-6 py-4 text-center">4.2/5</td>
                        <td className="px-6 py-4 text-center">3.8/5</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
              {/* Team Introduction Section */}
              <section className="py-24 bg-gradient-to-br from-[#23235b]/60 to-[#0a0a23]/80 relative">
                <div className="max-w-7xl mx-auto px-6">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Meet the Go-X Team</h2>
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-card/60 border border-border rounded-2xl p-8 shadow-lg flex flex-col items-center text-center">
                      <Icon name="User" size={48} className="text-primary mb-4" />
                      <h3 className="text-lg font-bold text-primary mb-1">Srini Chilukuri</h3>
                      <span className="text-text-secondary mb-2">Founder & CEO</span>
                    </div>
                    <div className="bg-card/60 border border-border rounded-2xl p-8 shadow-lg flex flex-col items-center text-center">
                      <Icon name="User" size={48} className="text-accent mb-4" />
                      <h3 className="text-lg font-bold text-accent mb-1">Lakshmi Chilukuri</h3>
                      <span className="text-text-secondary mb-2">Co-Founder & MD</span>
                    </div>
                    <div className="bg-card/60 border border-border rounded-2xl p-8 shadow-lg flex flex-col items-center text-center">
                      <Icon name="User" size={48} className="text-success mb-4" />
                      <h3 className="text-lg font-bold text-success mb-1">Pallavi Mishra</h3>
                      <span className="text-text-secondary mb-2">CHRO</span>
                    </div>
                  </div>
                </div>
              </section>
      {/* Integrations Section */}
      <section id="integrations" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-6 mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Seamless Integration
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Works effortlessly with your existing video conferencing platforms
            </p>
          </motion.div>

          <div className="flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-16">
            {integrations?.map((integration, index) => (
              <motion.div
                key={integration?.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group flex flex-col items-center space-y-4"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center group-hover:shadow-glow-primary transition-all duration-300 group-hover:scale-110">
                  <Icon name={integration?.icon} size={40} className="text-primary" />
                </div>
                <span className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {integration?.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* HumAIn Connection Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-8"
          >
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Powered by <span className="text-secondary">HumAIn</span> Technology
              </h2>
              <p className="text-xl text-text-secondary max-w-4xl mx-auto leading-relaxed">
                Go-X leverages our advanced HumAIn avatars technology to deliver emotionally aware, 
                real-time AI insights. Meet <span className="text-accent font-semibold">Zai Recruiter</span> - 
                the first HumAIn dedicated to recruitment, with Assistant and Sales Analyst avatars coming soon.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-secondary to-accent text-background hover:shadow-glow-secondary text-lg px-8 py-4"
              >
                Meet Zai Recruiter
                <Icon name="Bot" size={20} className="ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-secondary/30 text-secondary hover:bg-secondary/10 text-lg px-8 py-4"
              >
                Learn About HumAIn
                <Icon name="Brain" size={20} className="ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-8"
          >
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Ready to Transform Your Virtual Meetings?
              </h2>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                Join the future of AI-powered meeting insights. Experience the only platform 
                that provides live visual and audio cues for unprecedented meeting intelligence.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/dashboard">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-primary to-secondary text-background hover:shadow-glow-primary text-lg px-12 py-4"
                >
                  Get Started Now
                  <Icon name="Rocket" size={20} className="ml-2" />
                </Button>
              </Link>
              <Button 
                variant="ghost" 
                size="lg" 
                className="text-primary hover:text-foreground hover:bg-primary/10 text-lg px-12 py-4"
              >
                Schedule Demo
                <Icon name="Calendar" size={20} className="ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Footer */}
      <footer className="py-16 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Icon name="Brain" size={20} className="text-background" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-foreground tracking-tight">
                Go-X
              </span>
              <span className="text-xs text-text-secondary font-mono -mt-1">
                by TensorGo
              </span>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-8 md:space-y-0 md:space-x-16 mt-8">
            <div className="flex flex-col items-start">
              {/* Removed TensorGo Logo image as requested */}
              <span className="font-bold text-lg text-foreground mb-1">TensorGo Software Pvt. Ltd.</span>
              <span className="text-text-secondary mb-1">403, 4th Floor, B-Block, The Platina, Main Road Kondapur, Gachibowli, Hyderabad, Telangana, 500032.</span>
              <span className="text-text-secondary mb-1">info@tensorgo.com</span>
            </div>
            <div className="flex flex-col items-start">
              <span className="font-bold text-lg text-foreground mb-1">TensorGo Inc.</span>
              <span className="text-text-secondary mb-1">1007 North Orange Street, 4th Floor St 1382 Wilmington, Delaware(DE), 19801</span>
              <span className="text-text-secondary mb-1">info@tensorgo.com</span>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-text-secondary">
            © 2024 TensorGo. All rights reserved. Go-X is a flagship product of TensorGo Technologies.
          </p>
        </div>
      </div>
    </footer>
  </div>
  );
};

export default GoXLanding;