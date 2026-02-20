import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Mail, Github, Linkedin, Calendar, ExternalLink } from 'lucide-react';
import CinematicCanvas from './components/CinematicCanvas';

const Section = ({ children }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <section>
      <motion.div
        ref={ref}
        className="content"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </section>
  );
};

const App = () => {
  const { scrollYProgress } = useScroll(); // Use framer-motion's hook if available, or just native scroll

  return (
    <div className="relative w-full">
      <CinematicCanvas />

      <Section>
        <div className="relative inline-block group">
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            overflow: 'hidden',
            marginBottom: '20px',
            boxShadow: '0 0 20px rgba(41, 121, 255, 0.3)',
            border: '2px solid rgba(255, 255, 255, 0.1)',
            position: 'relative',
            zIndex: 1
          }}>
            <img
              src="/profile.png"
              alt="Aryan"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'grayscale(100%) contrast(120%) brightness(0.9)',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.filter = 'grayscale(0%) contrast(100%) brightness(1)'}
              onMouseOut={(e) => e.target.style.filter = 'grayscale(100%) contrast(120%) brightness(0.9)'}
            />
          </div>

        </div>
        <h1>Hi, I'm Aryan</h1>
        <h2 style={{ fontSize: 'clamp(30px, 5vw, 60px)', marginTop: '20px' }}>
          Software Engineer <br />
          <span style={{ color: '#b3b3b3' }}>& Web3 Developer</span>
        </h2>
        <p>Architecting secure, global-scale DApps and backend systems for international markets.</p>

        <div style={{ marginTop: '30px' }}>
          <strong style={{ color: '#fff' }}>Core:</strong> React, Angular, Node.js, Java, C++, JavaScript<br />
          <strong style={{ color: '#fff' }}>Web3:</strong> Solidity, Ether.js, TronWeb<br />
          <strong style={{ color: '#fff' }}>Infra:</strong> AWS, Docker, Git
        </div>
      </Section>

      <Section>
        <h2>Services.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
            <h3 className="text-xl font-bold text-[#00cea8] mb-3">Smart Contracts</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Secure, gas-optimized Solidity contracts for DeFi protocols, NFT marketplaces, and DAOs. Full unit testing & security focus.</p>
          </div>
          <div className="p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
            <h3 className="text-xl font-bold text-[#2979ff] mb-3">DApp Architecture</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Scalable frontend (React) and backend (Node.js) systems, seamless wallet integration and real-time blockchain indexing.</p>
          </div>
          <div className="p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
            <h3 className="text-xl font-bold text-[#915eff] mb-3">Bot Automation</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Custom Telegram bots for real-time notifications, withdrawal alerts, and balance monitoring. Seamlessly integrated with blockchain nodes.</p>
          </div>
          <div className="p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
            <h3 className="text-xl font-bold text-[#ff9100] mb-3">Backend & AWS</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Robust server-side logic (Node.js/Go) deployed on AWS/GCP. Enterprise-grade security, load balancing, and scaling.</p>
          </div>
        </div>
      </Section>

      <Section>
        <h2>Select Work.</h2>

        <div style={{ marginBottom: '40px' }}>
          <div className="flex justify-between items-center">
            <h3 style={{ fontSize: '32px', fontWeight: '600', color: '#fff' }}>Multi-Chain Wallet Approval</h3>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all">
              <Github size={24} color="white" />
            </a>
          </div>
          <p>Real-time detection of BEP20/ERC20/TRC20 assets upon wallet connection, with a secure admin panel for manual asset migration.</p>
          <div className="flex gap-3 mt-4">
            <a href="https://bscscan.report" target='_blank' className="px-4 py-1.5 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white hover:text-black transition-all duration-300">BEP20</a>
            <a href="https://sendusdteth.netlify.app" target='blank' className="px-4 py-1.5 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white hover:text-black transition-all duration-300">ERC20</a>
            <a href="https://securetron.in" target='_blank' className="px-4 py-1.5 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white hover:text-black transition-all duration-300">TRC20</a>
          </div>
        </div>

        <div style={{ marginBottom: '40px' }}>
          <div className="flex justify-between items-center">
            <h3 style={{ fontSize: '32px', fontWeight: '600', color: '#fff' }}>FinTech Banking Core</h3>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all">
              <Github size={24} color="white" />
            </a>
          </div>
          <p>Secure Java & Node.js banking system with ACID-compliant MySQL ledger.</p>
        </div>

        <div>
          <div className="flex justify-between items-center">
            <h3 style={{ fontSize: '32px', fontWeight: '600', color: '#fff' }}>Stripe Connect Platform</h3>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all">
              <Github size={24} color="white" />
            </a>
          </div>
          <p>Full-stack payment infrastructure with automated payout logic, webhook verification, and real-time transaction monitoring.</p>
        </div>
      </Section>

      <Section>
        <h2>My Approach.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
            <h3 className="text-xl font-bold text-[#00cea8] mb-3">Security</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Audit-ready smart contracts and secure enterprise-grade backends.</p>
          </div>
          <div className="p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
            <h3 className="text-xl font-bold text-[#2979ff] mb-3">Optimization</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Gas-efficient Solidity and high-performance, low-latency APIs.</p>
          </div>
          <div className="p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
            <h3 className="text-xl font-bold text-[#915eff] mb-3">Architecture</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Scalable, fault-tolerant systems designed to handle millions of users.</p>
          </div>
        </div>
      </Section>

      <Section>
        <h2>Case Study: Multi-Chain Approval.</h2>
        <div style={{ padding: '20px', borderLeft: '2px solid #fff', marginLeft: '10px' }}>
          <h3 style={{ fontSize: '24px', fontWeight: '600', color: '#fff', marginBottom: '10px' }}>
            The Architecture of Trustless Approvals
          </h3>
          <p style={{ marginBottom: '15px' }}>
            <strong>Challenge:</strong> Managing high-frequency asset approvals and transfers across Tron (TRC20), Ethereum (ERC20), and BSC (BEP20) simultaneously without dropping events.
          </p>
          <p style={{ marginBottom: '15px' }}>
            <strong>Solution:</strong> Built a non-blocking Node.js event loop that listens to blockchain RPCs. Used <code>ethers.js</code> for EVM chains and <code>TronWeb</code> for Tron.
          </p>
          <p>
            <strong>Stack:</strong> Node.js • React • Solidity
          </p>
        </div>
      </Section>

      <Section>
        <h2>Scale Your Vision.</h2>
        <p className="max-w-xl text-gray-400 mt-4 text-lg">
          I help ambitious founders and companies build secure, scalable Web3 infrastructure.
          <br />Let's discuss your project.
        </p>
        <div className="flex flex-wrap gap-4 mt-8">
          <a
            href="https://calendly.com/aryanmaheshwari6631/30min"
            target="_blank"
            className="group flex items-center gap-3 px-6 py-3 bg-[#00cea8]/10 text-[#00cea8] font-semibold rounded-xl border border-[#00cea8]/20 hover:bg-[#00cea8] hover:text-black transition-all duration-300"
          >
            <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Let's Connect
          </a>
          <a
            href="mailto:aryanmaheshwari6631@gmail.com"
            className="group flex items-center gap-3 px-6 py-3 bg-white/5 text-gray-300 font-semibold rounded-xl border border-white/10 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
          >
            <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Email Me
          </a>
          <a
            href="https://github.com/coderaryanlpu"
            target="_blank"
            className="group flex items-center gap-3 px-6 py-3 bg-white/5 text-gray-300 font-semibold rounded-xl border border-white/10 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
          >
            <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/aryxann"
            target="_blank"
            className="group flex items-center gap-3 px-6 py-3 bg-white/5 text-gray-300 font-semibold rounded-xl border border-white/10 hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] transition-all duration-300"
          >
            <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
            LinkedIn
          </a>
        </div>
      </Section>
    </div >
  );
};

export default App;
