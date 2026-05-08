import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Globe } from 'lucide-react';
import Orb from '../components/ui/Orb';
import StarBorder from '../components/ui/StarBorder';
import SpotlightCard from '../components/ui/SpotlightCard';

export default function SignUp() {
  const navigate = useNavigate();

  const handleSignUp = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'row', 
      width: '100vw', 
      height: '100vh', 
      background: '#050505', 
      color: '#fff', 
      overflow: 'hidden' 
    }}>
      
      {/* Left Side: Visuals (Hidden on small screens) */}
      <div className="auth-visuals" style={{ 
        flex: '1.2', 
        position: 'relative', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'radial-gradient(circle at 30% 50%, #1a1a2e 0%, #050505 100%)',
        borderRight: '1px solid rgba(255, 255, 255, 0.05)',
        overflow: 'hidden'
      }}>
        {/* Background Orb */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
          <Orb hoverIntensity={0.8} rotateOnHover={true} hue={280} backgroundColor="transparent" forceHoverState={false} />
        </div>

        {/* Content Overlay */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ position: 'relative', zIndex: 1, padding: '60px', maxWidth: '600px' }}
        >
          <StarBorder as="div" thickness={1} color="#8b5cf6" speed="5s" style={{ marginBottom: '32px' }}>
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '12px', 
              padding: '8px 16px', 
              background: 'rgba(255, 255, 255, 0.05)', 
              borderRadius: '999px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)'
            }}>
              <Globe size={18} color="#8b5cf6" />
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#9aa6c1', letterSpacing: '0.05em' }}>JOIN THE NETWORK</span>
            </div>
          </StarBorder>
          
          <h1 style={{ fontSize: '56px', fontWeight: '700', lineHeight: '1.1', marginBottom: '24px', letterSpacing: '-0.02em' }}>
            Build for a <br />
            <span style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              global audience.
            </span>
          </h1>
          <p style={{ fontSize: '18px', color: '#9aa6c1', lineHeight: '1.6', marginBottom: '40px' }}>
            Create an account to access advanced localization tools, bias detection, and real-time cultural adaptation for your projects.
          </p>

          <div style={{ display: 'flex', gap: '32px' }}>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#fff' }}>Free</div>
              <div style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Tier</div>
            </div>
            <div style={{ width: '1px', background: 'rgba(255, 255, 255, 0.1)' }} />
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#fff' }}>24/7</div>
              <div style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Support</div>
            </div>
            <div style={{ width: '1px', background: 'rgba(255, 255, 255, 0.1)' }} />
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#fff' }}>API</div>
              <div style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Access</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Side: Auth Form */}
      <div className="auth-form-container" style={{ 
        flex: '0.8', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: '40px',
        background: '#0a0a0a',
        position: 'relative'
      }}>
        {/* Floating Glassmorphism Auth Pane */}
        <SpotlightCard 
          spotlightColor="rgba(139, 92, 246, 0.15)"
          className="auth-card-motion"
          style={{ 
            width: '100%', 
            maxWidth: '420px', 
            padding: '48px', 
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)', 
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.08)', 
            borderRadius: '24px',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.4)'
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginBottom: '32px' }}>
            <div style={{ 
              width: '48px', height: '48px', borderRadius: '12px', background: 'linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 'bold', marginBottom: '24px',
              boxShadow: '0 8px 16px rgba(168, 85, 247, 0.3)'
            }}>
              PL
            </div>
            <h1 style={{ margin: 0, fontSize: '32px', fontWeight: '700', letterSpacing: '-0.5px' }}>Create account</h1>
            <p style={{ margin: '8px 0 0', color: '#9aa6c1', fontSize: '15px' }}>Start your localization journey today</p>
          </div>
          
          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={handleSignUp}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '13px', color: '#cbd5e1', fontWeight: '500' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} color="#64748b" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }} />
                <StarBorder color="#8b5cf6" speed="8s" thickness={1}>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    required 
                    style={{
                      width: '100%', padding: '14px 16px 14px 44px', background: 'transparent', border: 'none',
                      color: '#fff', fontSize: '15px', outline: 'none'
                    }}
                  />
                </StarBorder>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '13px', color: '#cbd5e1', fontWeight: '500' }}>Email address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} color="#64748b" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }} />
                <StarBorder color="#8b5cf6" speed="8s" thickness={1}>
                  <input 
                    type="email" 
                    placeholder="name@company.com" 
                    required 
                    style={{
                      width: '100%', padding: '14px 16px 14px 44px', background: 'transparent', border: 'none',
                      color: '#fff', fontSize: '15px', outline: 'none'
                    }}
                  />
                </StarBorder>
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '13px', color: '#cbd5e1', fontWeight: '500' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} color="#64748b" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }} />
                <StarBorder color="#8b5cf6" speed="8s" thickness={1}>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    required 
                    style={{
                      width: '100%', padding: '14px 16px 14px 44px', background: 'transparent', border: 'none',
                      color: '#fff', fontSize: '15px', outline: 'none'
                    }}
                  />
                </StarBorder>
              </div>
            </div>

            <StarBorder 
              type="submit" 
              color="#8b5cf6" 
              speed="4s" 
              thickness={2}
              style={{ width: '100%', marginTop: '8px' }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                Create Account <ArrowRight size={18} />
              </span>
            </StarBorder>
          </form>
          
          <p style={{ textAlign: 'center', marginTop: '32px', fontSize: '14px', color: '#9aa6c1' }}>
            Already have an account? <Link to="/login" style={{ color: '#fff', textDecoration: 'none', fontWeight: '500', marginLeft: '4px' }}>Sign in</Link>
          </p>
          </motion.div>
        </SpotlightCard>
      </div>

      {/* Mobile background (visible only on small screens) */}
      <style>{`
        @media (max-width: 1024px) {
          .auth-visuals { display: none !important; }
          .auth-form-container { 
            flex: 1 !important; 
            background: radial-gradient(circle at center, #1a1a2e 0%, #050505 100%) !important;
          }
          .mobile-orb {
            display: block !important;
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
            opacity: 0.4;
          }
        }
      `}</style>
      <div className="mobile-orb" style={{ display: 'none' }}>
        <Orb hue={280} />
      </div>
    </div>
  );
}

