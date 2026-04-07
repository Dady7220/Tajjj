import React, { useRef, useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Instagram, Linkedin, Twitter, Mail, Github, Send, ExternalLink, Code2 } from 'lucide-react';
import { cn } from './lib/utils';
import { HlsVideoPlayer } from './components/HlsVideoPlayer';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

const WordReveal = ({ text, highlightWords = [] }: { text: string, highlightWords?: string[] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const words = text.split(" ");
  
  return (
    <div ref={containerRef} className="flex flex-wrap gap-x-[0.3em] gap-y-0">
      {words.map((word, i) => {
        const start = i / words.length;
        const end = (i + 1) / words.length;
        const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1]);
        const isHighlighted = highlightWords.includes(word.replace(/[—.,]/g, ""));
        
        return (
          <motion.span
            key={i}
            style={{ opacity }}
            className={cn(
              isHighlighted ? "text-foreground" : "text-hero-subtitle"
            )}
          >
            {word}
          </motion.span>
        );
      })}
    </div>
  );
};

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-28 py-6 bg-transparent">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-7 h-7 border-2 border-foreground/60 rounded-full flex items-center justify-center group-hover:border-foreground transition-colors">
            <div className="w-3 h-3 border border-foreground/60 rounded-full group-hover:border-foreground transition-colors" />
          </div>
          <span className="text-xl font-bold tracking-tight">Taban Ngunar</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((item, i, arr) => (
            <React.Fragment key={item.name}>
              <Link 
                to={item.path} 
                className={cn(
                  "transition-colors",
                  location.pathname === item.path ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.name}
              </Link>
              {i < arr.length - 1 && <span className="text-muted-foreground/30">•</span>}
            </React.Fragment>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-3">
            {[
              { Icon: Github, url: "https://github.com/bielng" },
              { Icon: Linkedin, url: "https://www.linkedin.com/in/taban-ngunar-x217/" }
            ].map(({ Icon, url }, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-foreground hover:scale-110 transition-transform"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-foreground z-50"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <motion.span 
                animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-current rounded-full origin-left"
              />
              <motion.span 
                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-full h-0.5 bg-current rounded-full"
              />
              <motion.span 
                animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-current rounded-full origin-left"
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-background flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "text-4xl font-medium tracking-tighter",
                  location.pathname === item.path ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {item.name}
              </Link>
            ))}
            <div className="flex gap-6 mt-8">
              {[
                { Icon: Github, url: "https://github.com/bielng" },
                { Icon: Linkedin, url: "https://www.linkedin.com/in/taban-ngunar-x217/" }
              ].map(({ Icon, url }, i) => (
                <a
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass w-14 h-14 rounded-full flex items-center justify-center text-foreground"
                >
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Footer = () => (
  <footer className="py-12 px-8 md:px-28 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-border/10 mt-auto">
    <p className="text-muted-foreground text-sm">
      © 2026 Taban Ngunar. Data Scientist & Cloud Engineer.
    </p>
    <div className="flex items-center gap-8">
      {[
        { name: "GitHub", url: "https://github.com/bielng" },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/taban-ngunar-x217/" },
        { name: "Contact", url: "/contact" }
      ].map((item) => (
        item.url.startsWith('/') ? (
          <Link key={item.name} to={item.url} className="text-muted-foreground text-sm hover:text-foreground transition-colors">
            {item.name}
          </Link>
        ) : (
          <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground text-sm hover:text-foreground transition-colors">
            {item.name}
          </a>
        )
      ))}
    </div>
  </footer>
);

const Home = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="flex flex-col"
  >
    {/* Hero Section */}
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4"
      />
      <div className="absolute inset-0 bg-black/20 z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background to-transparent z-[2]" />

      <div className="relative z-10 text-center px-6 pt-28 md:pt-32 max-w-5xl">
        <motion.div 
          {...fadeUp(0.1)}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <span className="text-muted-foreground text-sm uppercase tracking-[3px]">Data Scientist & Cloud Engineer</span>
        </motion.div>

        <motion.h1 
          {...fadeUp(0.2)}
          className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] mb-8 leading-[0.95]"
        >
          Transforming lives through <span className="font-serif italic font-normal">data science</span> and digital empowerment.
        </motion.h1>

        <motion.p 
          {...fadeUp(0.3)}
          className="text-lg md:text-xl text-hero-subtitle max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Making data work for humanity with Python, AWS, Power BI & open-source tools. Refugee Tech Advocate.
        </motion.p>

        <motion.div 
          {...fadeUp(0.4)}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/projects">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-foreground text-background rounded-full px-10 py-4 font-bold text-sm tracking-wider w-full sm:w-auto"
            >
              VIEW PROJECTS
            </motion.button>
          </Link>
          <Link to="/about">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="liquid-glass rounded-full px-10 py-4 font-bold text-sm tracking-wider border border-white/10 w-full sm:w-auto"
            >
              ABOUT ME
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Data has changed Section */}
    <section className="pt-52 md:pt-64 pb-24 px-8 md:px-28 text-center">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] mb-12 leading-[0.95]"
      >
        Data has <span className="font-serif italic font-normal">changed.</span> Have you?
      </motion.h2>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-muted-foreground text-lg max-w-2xl mx-auto mb-24 leading-relaxed"
      >
        As a Data Scientist & Cloud Engineer, I help organizations and communities navigate the complex landscape of digital transformation and data-driven impact.
      </motion.p>

      <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-20">
        {[
          { name: "Python", desc: "Building robust data pipelines and ML models.", icon: "https://drive.google.com/thumbnail?id=1eI0Vy0egaWnoWHEG-4zH3XrwfHUrYnxD&sz=w1000" },
          { name: "AWS", desc: "Architecting scalable cloud solutions for global impact.", icon: "https://drive.google.com/thumbnail?id=1t7ud8rHzb0S74xWjO00txKpfFsRUnBpT&sz=w1000" },
          { name: "Power BI", desc: "Visualizing complex data into actionable insights.", icon: "https://drive.google.com/thumbnail?id=14vhVQhLE2dQSGprvf_B72kxTq7pesVyg&sz=w1000" }
        ].map((platform, i) => (
          <motion.div 
            key={platform.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="flex flex-col items-center"
          >
            <div className="w-48 h-48 mb-8 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500">
              <img 
                src={platform.icon} 
                alt={platform.name} 
                className="w-full h-full object-contain rounded-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="font-semibold text-base mb-2">{platform.name}</h3>
            <p className="text-muted-foreground text-sm max-w-[200px]">{platform.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="text-muted-foreground text-sm"
      >
        Empowering Communities Through Technology.
      </motion.p>
    </section>

    {/* Mission Section */}
    <section className="pb-32 md:pb-44 px-8 md:px-28">
      <div className="flex justify-center mb-20">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full max-w-[800px] aspect-square object-cover rounded-3xl"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4"
        />
      </div>

      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-2xl md:text-4xl lg:text-5xl font-medium tracking-[-1px] leading-tight">
          <WordReveal 
            text="I'm building a future where technology meets humanity — where data finds purpose, communities find reach, and every digital tool becomes a catalyst for change."
            highlightWords={["technology", "meets", "humanity"]}
          />
        </div>
        <div className="text-xl md:text-2xl lg:text-3xl font-medium mt-10 leading-relaxed">
          <WordReveal 
            text="A journey where data science, cloud engineering, and social impact flow together — with less noise, less friction, and more meaning for everyone involved."
          />
        </div>
      </div>
    </section>

    {/* Expertise Section */}
    <section className="py-32 md:py-44 px-8 md:px-28 border-t border-border/30">
      <div className="max-w-7xl mx-auto">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs tracking-[3px] uppercase text-muted-foreground mb-6 block"
        >
          EXPERTISE
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-medium mb-16"
        >
          Solutions for <span className="font-serif italic font-normal">impactful</span> technology
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full aspect-[3/1] object-cover rounded-2xl"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4"
          />
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            { title: "Data Science", desc: "Transforming raw data into meaningful insights for social and business impact." },
            { title: "Cloud Engineering", desc: "Architecting secure and scalable cloud infrastructure using AWS and open-source." },
            { title: "Refugee Tech", desc: "Advocating for digital empowerment and tech access for displaced communities." },
            { title: "Open Source", desc: "Contributing to and leveraging open-source tools for humanitarian solutions." }
          ].map((feature, i) => (
            <motion.div 
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <h3 className="font-semibold text-base mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </motion.div>
);

const Projects = () => {
  const projects = [
    {
      title: "Motor Vehicle Thefts Analysis",
      category: "New Zealand Crime Data • SQL Database Analysis",
      description: "Comprehensive analysis of motor vehicle theft patterns in New Zealand using SQL databases. Identified key trends, recovery rates, and geographic distribution of incidents to inform law enforcement strategies and public safety initiatives.",
      tags: ["SQL", "Data Analysis", "Public Safety"],
      image: "https://drive.google.com/thumbnail?id=15PijZPL2yTm1GPYMRrsrCKT9PrFYCcot&sz=w1000",
      github: "https://github.com/bielng/motor-vehicle-thefts-analysis-in-new-zealand",
      demo: "#"
    },
    {
      title: "Linear Regression Model Validation",
      category: "Computer Pricing Analysis • Statistical Modeling",
      description: "End-to-end linear regression analysis for computer pricing with comprehensive model assumption checking. Demonstrated advanced statistical techniques including residual analysis, multicollinearity detection, and model optimization.",
      tags: ["Python", "Statistics", "Machine Learning"],
      image: "https://drive.google.com/thumbnail?id=1OES_73XBu9mzKkAsNgtdbxIqilJbKVKi&sz=w1000",
      github: "https://github.com/bielng/model_assumption",
      demo: "#"
    },
    {
      title: "Maven Music Customer Churn Analysis",
      category: "Music Streaming Platform • Predictive Analytics",
      description: "Predictive analysis of customer churn for a music streaming platform. Revealed critical insights about user engagement patterns, with findings showing that discounts and Pop music drive churn while community engagement reduces it significantly.",
      tags: ["Predictive Analytics", "Churn Analysis", "Business Insights"],
      image: "https://drive.google.com/thumbnail?id=1wnaB8uxtKeJweWCGBuTSdy8EZCqUi0ro&sz=w1000",
      github: "https://github.com/bielng/Maven_Music_Customer_Churn_Analysis_Project",
      demo: "#"
    },
    {
      title: "Movie Ratings Data Cleaning & EDA",
      category: "Entertainment Industry • Data Preprocessing",
      description: "Comprehensive data cleaning and exploratory data analysis of movie ratings dataset. Applied advanced preprocessing techniques, handled missing values, and performed statistical analysis to uncover patterns in movie ratings and user preferences.",
      tags: ["EDA", "Data Cleaning", "Python"],
      image: "https://drive.google.com/thumbnail?id=18sVQ80h1rb3vhtmvbWdVBNlMun33ZZWr&sz=w1000",
      github: "https://github.com/bielng/data_cleaning_and_EDA_prep_project",
      demo: "#"
    },
    {
      title: "Data Cleaning & Transformation Pipeline",
      category: "End-to-End Data Processing • Workflow Automation",
      description: "Complete data processing pipeline demonstrating end-to-end data preparation workflow. Showcased advanced techniques in data transformation, feature engineering, and quality assurance for machine learning readiness.",
      tags: ["Automation", "ETL", "Data Engineering"],
      image: "https://drive.google.com/thumbnail?id=1jRN7I_LcJqD_sJAt2gNZhrEWtoF9tSyG&sz=w1000",
      github: "https://github.com/bielng/Data-Cleaning-and-Transformation-Project",
      demo: "#"
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 px-8 md:px-28 max-w-7xl mx-auto"
    >
      <motion.div {...fadeUp(0)} className="mb-20">
        <span className="text-xs tracking-[3px] uppercase text-muted-foreground mb-6 block">PROJECTS</span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] leading-[0.95] mb-12">
          Real-world <span className="font-serif italic font-normal">applications</span> and case studies.
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
          Explore my portfolio of data science projects showcasing analytical skills, machine learning expertise, and business impact through data-driven insights.
        </p>
      </motion.div>

      <div className="grid gap-24">
        {projects.map((project, i) => (
          <motion.div 
            key={project.title}
            {...fadeUp(0.1 + i * 0.1)}
            className="group grid md:grid-cols-2 gap-12 items-center"
          >
            <div className={cn(
              "relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/5",
              i % 2 === 1 ? "md:order-2" : ""
            )}>
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700 pointer-events-none" />
            </div>
            
            <div className="space-y-6">
              <span className="text-xs font-medium tracking-widest text-muted-foreground uppercase">{project.category}</span>
              <h3 className="text-3xl md:text-4xl font-medium tracking-tight">{project.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] tracking-widest uppercase px-3 py-1 rounded-full border border-white/10 bg-white/5 text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-6 pt-4">
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase hover:text-muted-foreground transition-colors"
                >
                  <Code2 size={18} /> View Code
                </a>
                <a 
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase hover:text-muted-foreground transition-colors"
                >
                  <ExternalLink size={18} /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const About = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="pt-32 pb-24 px-8 md:px-28 max-w-7xl mx-auto"
  >
    <motion.div {...fadeUp(0)} className="mb-20">
      <span className="text-xs tracking-[3px] uppercase text-muted-foreground mb-6 block">ABOUT ME</span>
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] leading-[0.95] mb-12">
        A journey of <span className="font-serif italic font-normal">purpose</span> and technology.
      </h1>
    </motion.div>

    <div className="grid md:grid-cols-2 gap-20 mb-32">
      <motion.div {...fadeUp(0.1)} className="space-y-8">
        <p className="text-xl md:text-2xl text-hero-subtitle leading-relaxed">
          I am a Data Scientist and Cloud Engineer dedicated to transforming lives through digital empowerment. My work sits at the intersection of advanced analytics and humanitarian advocacy.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          As a Refugee Tech Advocate, I understand the profound impact that access to technology and digital skills can have on displaced communities. My journey is driven by the belief that data, when used ethically and creatively, can be a powerful force for humanity.
        </p>
      </motion.div>
      <motion.div {...fadeUp(0.2)} className="relative aspect-square rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
        <img 
          src="https://picsum.photos/seed/taban/800/800" 
          alt="Taban Ngunar" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </div>

    <div className="border-t border-border/30 pt-20 mb-32">
      <motion.h2 {...fadeUp(0)} className="text-3xl md:text-5 font-medium mb-16">Professional Journey</motion.h2>
      <div className="grid md:grid-cols-2 gap-12">
        {[
          { title: "Digital Skills Trainer", desc: "Empowering individuals with the tools needed to thrive in a digital-first world." },
          { title: "AI & Data Engineering", desc: "Specializing in the architecture and implementation of intelligent data systems." },
          { title: "Refugee Tech Advocate", desc: "Championing digital inclusion and tech access for marginalized populations." },
          { title: "Data Science Development", desc: "Building portfolios of impact-driven projects that solve real-world problems." }
        ].map((item, i) => (
          <motion.div 
            key={item.title}
            {...fadeUp(0.1 + i * 0.1)}
            className="liquid-glass p-8 rounded-2xl border border-white/5"
          >
            <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>

    <motion.div 
      {...fadeUp(0)}
      className="bg-foreground text-background p-12 md:p-20 rounded-[3rem] text-center"
    >
      <h2 className="text-3xl md:text-5xl font-medium mb-8">Let's collaborate on something <span className="font-serif italic font-normal">meaningful.</span></h2>
      <Link to="/contact">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-background text-foreground rounded-full px-12 py-4 font-bold text-sm tracking-wider"
        >
          GET IN TOUCH
        </motion.button>
      </Link>
    </motion.div>
  </motion.div>
);

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 md:pt-32 pb-16 md:pb-24 px-6 md:px-28 max-w-7xl mx-auto"
    >
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <motion.div {...fadeUp(0)} className="max-w-xl">
          <span className="text-[10px] tracking-[4px] uppercase text-muted-foreground mb-6 block font-medium">CONTACT</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-[-2px] leading-[1.1] mb-8">
            Let's start a <span className="font-serif italic font-normal">conversation.</span>
          </h1>
          <p className="text-muted-foreground text-base md:text-lg mb-12 leading-relaxed">
            Whether you have a project in mind, want to collaborate, or just want to say hi, I'd love to hear from you. I'm always open to discussing new opportunities and impactful ideas.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {[
              { label: "Email", value: "ngunartaban@gmail.com", Icon: Mail, href: "mailto:ngunartaban@gmail.com" },
              { label: "LinkedIn", value: "taban-ngunar-x217", Icon: Linkedin, href: "https://www.linkedin.com/in/taban-ngunar-x217/" },
              { label: "GitHub", value: "bielng", Icon: Github, href: "https://github.com/bielng" }
            ].map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group p-4 rounded-2xl hover:bg-white/5 transition-colors"
              >
                <div className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                  <item.Icon size={20} />
                </div>
                <div className="overflow-hidden">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">{item.label}</p>
                  <p className="text-foreground font-medium truncate">{item.value}</p>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeUp(0.2)} className="liquid-glass p-6 md:p-10 lg:p-12 rounded-[2rem] md:rounded-[2.5rem] border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground ml-1 font-medium">Full Name</label>
              <input 
                required
                type="text" 
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-3.5 md:py-4 outline-none focus:border-white/30 focus:bg-white/[0.05] transition-all"
                placeholder="Taban Ngunar"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground ml-1 font-medium">Email Address</label>
              <input 
                required
                type="email" 
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-3.5 md:py-4 outline-none focus:border-white/30 focus:bg-white/[0.05] transition-all"
                placeholder="your@email.com"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground ml-1 font-medium">Your Message</label>
              <textarea 
                required
                rows={4}
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-3.5 md:py-4 outline-none focus:border-white/30 focus:bg-white/[0.05] transition-all resize-none"
                placeholder="Tell me about your project or inquiry..."
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              disabled={isSubmitted}
              className={cn(
                "w-full rounded-xl md:rounded-2xl py-4 md:py-5 font-bold tracking-widest flex items-center justify-center gap-3 transition-all duration-500",
                isSubmitted 
                  ? "bg-white/10 text-muted-foreground cursor-default" 
                  : "bg-foreground text-background hover:bg-white/90"
              )}
            >
              {isSubmitted ? (
                <>
                  MESSAGE SENT
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-5 h-5 bg-background rounded-full flex items-center justify-center"
                  >
                    <div className="w-2 h-2 bg-foreground rounded-full" />
                  </motion.div>
                </>
              ) : (
                <>
                  SEND MESSAGE
                  <Send size={16} className="md:size-[18px]" />
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col selection:bg-white selection:text-black">
      <Navbar />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
