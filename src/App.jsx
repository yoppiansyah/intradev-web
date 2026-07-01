import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Moon, Sun, ArrowRight, Code2, Smartphone, Cloud, Server, Network, 
  Wifi, ShieldCheck, Bot, Database, GitMerge, Cpu, Settings, ChevronDown, 
  MapPin, Phone, MessageCircle, Mail, Clock, ArrowUp, CheckCircle2, Users, 
  Zap, Layers, Globe, Headphones, DollarSign, Lock
} from 'lucide-react';
import './App.css';

const navLinks = ['Home', 'About', 'Services', 'Portfolio', 'Contact'];
const services = [
  { Icon: Code2, title: 'Website Development', desc: 'High-performance web apps using modern frameworks.' },
  { Icon: Smartphone, title: 'Mobile Application', desc: 'Native & cross-platform iOS/Android applications.' },
  { Icon: Cloud, title: 'Cloud Infrastructure', desc: 'Scalable AWS, GCP, and Azure cloud architecture.' },
  { Icon: Server, title: 'Server Management', desc: '24/7 monitoring and Linux administration.' },
  { Icon: Network, title: 'Network Engineering', desc: 'Enterprise routing and switching solutions.' },
  { Icon: Wifi, title: 'Fiber Optic Solution', desc: 'High-speed backbone and last-mile connectivity.' },
  { Icon: ShieldCheck, title: 'Cyber Security', desc: 'Advanced threat protection and penetration testing.' },
  { Icon: Bot, title: 'AI Automation', desc: 'Machine learning models and process automation.' },
  { Icon: Database, title: 'Database Management', desc: 'SQL & NoSQL optimization and clustering.' },
];
const whyChooseUs = [
  { Icon: Users, title: 'Professional Team', desc: 'Certified IT experts with years of experience.' },
  { Icon: Zap, title: 'Fast Response', desc: 'Quick support and deployment times.' },
  { Icon: Layers, title: 'Enterprise Solution', desc: 'Scalable architecture for large businesses.' },
  { Icon: Globe, title: 'Modern Technology', desc: 'Using the latest and most reliable tech stacks.' },
  { Icon: Headphones, title: '24/7 Support', desc: 'Round-the-clock monitoring and assistance.' },
  { Icon: Lock, title: 'High Security', desc: 'Industry-standard encryption and compliance.' },
];

const portfolios = [
  { 
    title: 'Enterprise ERP System', 
    category: 'Web App', 
    tech: 'React, Node.js',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop'
  },
  { 
    title: 'E-Commerce Platform', 
    category: 'Mobile App', 
    tech: 'React Native',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop'
  },
  { 
    title: 'ISP Management', 
    category: 'Network', 
    tech: 'Mikrotik, PHP',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop'
  },
  { 
    title: 'AI Chatbot Support', 
    category: 'AI', 
    tech: 'Python, OpenAI',
    image: 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=400&h=300&fit=crop'
  }
];

const faqs = [
  { q: 'Apakah INTRADEV melayani perusahaan skala kecil?', a: 'Tentu, kami melayani perusahaan dari skala UMKM hingga Enterprise.' },
  { q: 'Berapa lama waktu pengerjaan sebuah aplikasi?', a: 'Waktu pengerjaan tergantung kompleksitas. Rata-rata 1 hingga 3 bulan.' },
  { q: 'Apakah website yang dibuat sudah SEO Friendly?', a: 'Ya, semua website yang kami bangun mengikuti standar SEO terkini.' },
  { q: 'Apakah ada garansi setelah project selesai?', a: 'Ya, kami memberikan garansi support gratis selama 3 bulan pasca launching.' }
];

const Counter = ({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const stepTime = Math.max(Math.floor(duration / value), 20);
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= value) clearInterval(timer);
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);
  return <span ref={ref}>{count}{suffix}</span>;
};

const Preloader = () => (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white dark:bg-gray-900">
    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-4xl font-extrabold text-accent">INTRADEV</motion.div>
    <motion.div className="absolute bottom-0 left-0 h-1 bg-accent" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2, ease: 'easeInOut' }} />
  </div>
);

const CursorGlow = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  return <motion.div className="cursor-glow hidden md:block" style={{ left: mousePos.x, top: mousePos.y }} transition={{ type: 'spring', damping: 20, stiffness: 200 }} />;
};

const Navbar = ({ darkMode, setDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-extrabold text-gray-800 dark:text-white">INTRA<span className="text-accent">DEV</span></a>
        <ul className="hidden md:flex space-x-8 text-sm font-medium">
          {navLinks.map((link) => (<li key={link}><a href={`#${link.toLowerCase()}`} className="hover:text-accent transition-colors text-gray-700 dark:text-gray-300">{link}</a></li>))}
        </ul>
        <div className="flex items-center space-x-4">
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-accent hover:text-white transition-all text-gray-700 dark:text-gray-300">{darkMode ? <Sun size={18} /> : <Moon size={18} />}</button>
          <a href="#contact" className="hidden md:block px-6 py-2 bg-accent text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-accent/50">Get Started</a>
          <button className="md:hidden text-gray-800 dark:text-white" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <Menu />}</button>
        </div>
      </div>
      <AnimatePresence>{mobileMenu && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md mt-3 mx-4 rounded-xl overflow-hidden shadow-lg">
          <ul className="flex flex-col p-4 space-y-3">{navLinks.map((link) => (<li key={link} onClick={() => setMobileMenu(false)}><a href={`#${link.toLowerCase()}`} className="block py-2 hover:text-accent text-gray-700 dark:text-gray-300">{link}</a></li>))}</ul>
        </motion.div>
      )}</AnimatePresence>
    </motion.nav>
  );
};

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-white dark:bg-gray-900">
    <div className="absolute inset-0 aurora-bg opacity-20 dark:opacity-10 z-0"></div>
    <div className="container mx-auto px-6 z-10 text-center">
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-7xl font-extrabold leading-tight max-w-5xl mx-auto text-gray-800 dark:text-white">Transforming Ideas Into <span className="gradient-text">Digital Innovation</span></motion.h1>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">INTRADEV membantu perusahaan melakukan transformasi digital melalui solusi software, jaringan, cloud, keamanan, dan otomatisasi yang modern.</motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-10 flex flex-col md:flex-row gap-4 justify-center">
        <a href="#contact" className="group px-8 py-4 bg-accent text-white rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-accent/40 transition-all">Consultation <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></a>
        <a href="#services" className="px-8 py-4 bg-white dark:bg-gray-800 rounded-full font-semibold text-gray-700 dark:text-gray-300 hover:border-accent transition-all border border-gray-200 dark:border-gray-700">Explore Services</a>
      </motion.div>
    </div>
  </section>
);

const About = () => {
  const stats = [
    { value: 50, suffix: '+', label: 'Projects' }, 
    { value: 30, suffix: '+', label: 'Clients' }, 
    { value: 8, suffix: '+', label: 'Years Exp' }, 
    { value: 99, suffix: '%', label: 'Satisfaction' }
  ];
  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h4 className="text-accent font-semibold mb-2">Who We Are</h4>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-white">Enterprise IT Solution Partner</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">INTRADEV merupakan perusahaan teknologi yang bergerak di bidang Software Development, IT Infrastructure, Cloud, Networking, Cyber Security, dan AI.</p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">Kami membantu bisnis berkembang melalui solusi teknologi yang scalable, aman, dan inovatif.</p>
          </motion.div>
          <motion.div className="grid grid-cols-2 gap-6" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            {stats.map((s, i) => (
              <div key={i} className="bg-white dark:bg-gray-700 p-6 rounded-2xl text-center hover:scale-105 transition-transform shadow-md dark:shadow-gray-900/30">
                <h3 className="text-4xl md:text-5xl font-extrabold text-accent mb-2">
                  <Counter value={s.value} suffix={s.suffix} />
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => (
  <section id="services" className="py-24 bg-white dark:bg-gray-900">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <motion.h4 className="text-accent font-semibold mb-2" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>Our Services</motion.h4>
        <motion.h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>Comprehensive IT Solutions</motion.h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} whileHover={{ y: -5 }} className="group bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl hover:shadow-2xl transition-all border border-gray-100 dark:border-gray-700">
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent transition-all"><s.Icon size={28} className="text-accent group-hover:text-white transition-colors" /></div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">{s.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{s.desc}</p>
            <button className="text-accent text-sm font-medium flex items-center gap-2">Learn More <ArrowRight size={14} /></button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const WhyChooseUs = () => (
  <section className="py-24 bg-gray-50 dark:bg-gray-800">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h4 className="text-accent font-semibold mb-2">Why Choose Us</h4>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">Trusted by Many Companies</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {whyChooseUs.map((w, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-start gap-4 p-6 bg-white dark:bg-gray-700 rounded-2xl shadow-sm dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-600">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0"><w.Icon className="text-accent" /></div>
            <div><h3 className="text-lg font-semibold mb-1 text-gray-800 dark:text-white">{w.title}</h3><p className="text-gray-600 dark:text-gray-300 text-sm">{w.desc}</p></div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Portfolio = () => (
  <section id="portfolio" className="py-24 bg-white dark:bg-gray-900">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h4 className="text-accent font-semibold mb-2">Our Portfolio</h4>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">Recent Projects</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {portfolios.map((p, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, scale: 0.9 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }} 
            className="group relative rounded-2xl overflow-hidden h-64 bg-gray-200 dark:bg-gray-700 shadow-lg hover:shadow-2xl transition-all"
          >
            <img 
              src={p.image} 
              alt={p.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://via.placeholder.com/400x300/2563eb/ffffff?text=${p.title.replace(/ /g, '+')}`;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent z-10"></div>
            <div className="absolute bottom-0 p-6 z-20 text-white">
              <span className="text-xs bg-accent px-2 py-1 rounded-full">{p.category}</span>
              <h3 className="text-xl font-bold mt-2">{p.title}</h3>
              <p className="text-xs text-gray-300">{p.tech}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const [open, setOpen] = useState(null);
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h4 className="text-accent font-semibold mb-2">FAQ</h4>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="bg-white dark:bg-gray-700 rounded-xl overflow-hidden shadow-sm dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-600">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex justify-between items-center p-5 text-left text-gray-800 dark:text-white font-semibold">
                {f.q}<ChevronDown className={`transition-transform ${open === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>{open === i && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="p-5 pt-0 text-gray-600 dark:text-gray-300">{f.a}</p></motion.div>)}</AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-24 bg-white dark:bg-gray-900">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h4 className="text-accent font-semibold mb-2">Get In Touch</h4>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">Let's Build Your Next Project</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-12">
        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-gray-700 dark:text-gray-300"><MapPin className="text-accent" /> Jl.Kenanga 2 No.11, Lubuklinggau . Sumsel, ID</div>
            <a href="https://wa.me/6282289467410" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-700 dark:text-gray-300 hover:text-green-600 transition-colors">
              <MessageCircle className="text-green-500" /> 0822-8946-7410
            </a>
          </div>
        </motion.div>
        <motion.form initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-gray-50 dark:bg-gray-800 p-8 rounded-3xl space-y-4 border border-gray-100 dark:border-gray-700" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Nama Lengkap" className="w-full bg-transparent border-b border-gray-300 dark:border-gray-600 py-2 focus:outline-none focus:border-accent text-gray-800 dark:text-white" required />
          <input type="email" placeholder="Email" className="w-full bg-transparent border-b border-gray-300 dark:border-gray-600 py-2 focus:outline-none focus:border-accent text-gray-800 dark:text-white" required />
          <textarea placeholder="Pesan Anda" rows="4" className="w-full bg-transparent border-b border-gray-300 dark:border-gray-600 py-2 focus:outline-none focus:border-accent text-gray-800 dark:text-white resize-none" required></textarea>
          <button type="submit" className="w-full py-3 bg-accent text-white rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all">Kirim Pesan</button>
        </motion.form>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
    <div className="container mx-auto px-6 text-center">
      <h3 className="text-2xl font-extrabold text-white mb-2">INTRA<span className="text-accent">DEV</span></h3>
      <p className="text-sm mb-4">Transforming Ideas Into Digital Innovation.</p>
      <div className="flex justify-center gap-6 text-sm mb-6">
        <a href="#home" className="hover:text-accent">Home</a>
        <a href="#about" className="hover:text-accent">About</a>
        <a href="#services" className="hover:text-accent">Services</a>
        <a href="#contact" className="hover:text-accent">Contact</a>
      </div>
      <div className="border-t border-gray-800 pt-6 text-xs">&copy; 2024 INTRADEV. All Rights Reserved.</div>
    </div>
  </footer>
);

const BackToTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <AnimatePresence>{show && (
      <motion.button initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-8 right-8 p-3 bg-accent text-white rounded-full shadow-lg z-50">
        <ArrowUp size={24} />
      </motion.button>
    )}</AnimatePresence>
  );
};

const WhatsAppButton = () => (
  <motion.a 
    href="https://wa.me/6282289467410?text=Halo%20INTRADEV,%20saya%20ingin%20konsultasi%20mengenai%20layanan%20IT." 
    target="_blank" 
    rel="noopener noreferrer"
    className="fixed bottom-8 left-8 p-4 bg-green-500 text-white rounded-full shadow-lg z-50 flex items-center justify-center hover:scale-110 transition-transform"
    initial={{ scale: 0 }} 
    animate={{ scale: 1 }} 
    transition={{ delay: 2.5, type: 'spring' }}
    title="Chat via WhatsApp"
  >
    <MessageCircle size={28} />
  </motion.a>
);

function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  if (loading) return <Preloader />;

  return (
    <div className="relative overflow-x-hidden bg-white dark:bg-gray-900">
      <CursorGlow />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Portfolio />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  );
}

export default App;