import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Barcode, 
  User, 
  Mail, 
  AtSign, 
  Check, 
  X, 
  Loader2, 
  Ticket, 
  Star, 
  AlertCircle 
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for merging tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || '';

// Prize showcase layout.
// 'image' shows one promo graphic (PRIZE_IMAGE).
// 'cards' shows the two side-by-side card slabs with spec panels below them.
const PRIZE_LAYOUT: 'image' | 'cards' = 'image';

const PRIZE_IMAGE = {
  src: 'https://susavocado.com/2026FinalePrizes.png',
  alt: 'Prizes: Glu3trap Kimi Antonelli Color Blast card, 1:5 scale helmets, and a Zion case',
};

interface ValidationResult {
  valid: boolean;
  message?: string;
  error?: string;
}

export default function App() {
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  
  const [isValidating, setIsValidating] = useState(false);
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [validationMessage, setValidationMessage] = useState('');
  const [systemStatus, setSystemStatus] = useState('System: Ready');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  // Background Emojis Effect
  const [emojis, setEmojis] = useState<{ id: number; x: number; y: number; size: number; rotation: number; speed: number }[]>([]);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const newEmojis = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      rotation: Math.random() * 360,
      speed: (Math.random() * 0.4 + 0.1) * (Math.random() < 0.5 ? 1 : -1)
    }));
    setEmojis(newEmojis);

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Code Validation Logic
  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    
    if (!code.trim()) {
      setIsValid(null);
      setValidationMessage('');
      return;
    }

    setIsValidating(true);
    setIsValid(null);
    setValidationMessage('');

    debounceTimer.current = setTimeout(async () => {
      if (!GOOGLE_SCRIPT_URL) {
        setIsValid(false);
        setValidationMessage('Redemption endpoint not configured');
        setSystemStatus('System: Not Configured');
        setIsValidating(false);
        return;
      }

      try {
        setSystemStatus('System: Connecting to Sheet...');
        const url = `${GOOGLE_SCRIPT_URL}?action=validate&code=${encodeURIComponent(code)}`;
        
        const response = await fetch(url, {
          method: 'GET',
          credentials: 'omit',
          cache: 'no-store',
          redirect: 'follow'
        });

        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

        const data: ValidationResult = await response.json();
        
        if (data.error) throw new Error(data.error);

        setIsValid(data.valid);
        setValidationMessage(data.message || (data.valid ? 'Code Valid!' : 'Invalid Code'));
        setSystemStatus('System: Online');
      } catch (error) {
        console.error("Validation failed:", error);
        setIsValid(false);
        setValidationMessage('Verification Failed');
        setSystemStatus('System: Error');
      } finally {
        setIsValidating(false);
      }
    }, 800);

    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [code]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || isSubmitting || !GOOGLE_SCRIPT_URL) return;

    setIsSubmitting(true);
    try {
      const url = new URL(GOOGLE_SCRIPT_URL);
      url.searchParams.append('action', 'submit');
      url.searchParams.append('code', code);
      url.searchParams.append('name', name);
      url.searchParams.append('email', email);
      url.searchParams.append('username', username);

      await fetch(url.toString(), {
        method: 'GET',
        credentials: 'omit',
        redirect: 'follow'
      });
      
      setShowModal(true);
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setCode('');
    setName('');
    setEmail('');
    setUsername('');
    setIsValid(null);
    setValidationMessage('');
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Background Emojis */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {emojis.map((emoji) => (
          <div
            key={emoji.id}
            className="absolute opacity-10 select-none"
            style={{
              left: `${emoji.x}%`,
              top: `${emoji.y}%`,
              fontSize: `${emoji.size}rem`,
              transform: `translateY(${scrollY * emoji.speed}px) rotate(${emoji.rotation}deg)`,
              transition: 'transform 0.1s linear'
            }}
          >
            🥑
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="pt-8 pb-2 text-center relative z-10 flex flex-col items-center">
        <motion.img 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          src="https://susavocado.com/SusAvocado_Logo-1.png" 
          alt="SusAvocado Logo" 
          className="h-24 md:h-32 w-auto mb-2 drop-shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
        
        <h1 className="text-5xl md:text-7xl mb-2 text-white font-righteous">
          <span className="text-neon-green">SKUNK</span> REDEMPTIONS
        </h1>
        
        <div className="inline-block glass-panel rounded-full px-8 py-3 mb-0">
          <span className="text-green-500 uppercase tracking-widest text-xs font-bold flex items-center justify-center">
            Official Redemption Portal of SusAvocado <br /> and select breaks from Goldenpulls 
          </span>
          <p className="text-gray-400 mt-2 text-sm">
            Find us on <a href="https://www.whatnot.com/s/T6DrveM1" target="_blank" className="hover:text-neon-green transition-colors underline">Whatnot</a> and <a href="https://www.instagram.com/susavocado_pulls/" target="_blank" className="hover:text-neon-green transition-colors underline">Instagram</a>
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 pb-20 relative z-10">
        <div className="max-w-2xl mx-auto w-full">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-card-bg border-2 border-[#333] rounded-3xl p-8 bg-stripes flex flex-col h-full mt-4 shadow-2xl"
          >
            <h2 className="text-3xl text-white text-center text-balance mb-3 font-righteous">2026 Skunk Show Finale 🎉</h2>

            <p className="text-gray-300 text-center text-base text-pretty leading-relaxed max-w-md mx-auto mb-6">
              2026 Skunk Show Finale is on <span className="text-neon-green font-semibold whitespace-nowrap">January 6 at 9:30pm EST</span>. All tickets entered in 2026 are automatically entered into the final show prize pool. Don't worry, skunk tickets are back in 2027 as quarterly shows with <span className="text-white font-bold">BIGGER</span> prizes! Stay tuned.
            </p>

            <div className="text-center mb-6">
              <div className="inline-block bg-green-900/30 text-green-400 text-lg px-4 py-2 rounded mb-4">
                {PRIZE_LAYOUT === 'cards' ? 'Winner will choose between...' : 'Multiple winners with prizes such as...'}
              </div>

              {PRIZE_LAYOUT === 'image' ? (
                <motion.div
                  initial={{ scale: 0.92, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, type: 'spring' }}
                  className="mx-auto mb-6 w-full max-w-md rounded-2xl overflow-hidden border border-green-500/30 shadow-2xl"
                >
                  <img
                    src={PRIZE_IMAGE.src}
                    alt={PRIZE_IMAGE.alt}
                    width={1080}
                    height={1080}
                    className="block w-full h-auto"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              ) : (
              <div className="flex flex-col sm:flex-row justify-center items-center sm:items-start gap-6 mb-6">
                {/* Card 1 */}
                <motion.div 
                  initial={{ rotateY: 180, scale: 0.8, opacity: 0 }}
                  whileInView={{ rotateY: 0, scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, type: 'spring' }}
                  className="flex flex-col items-center w-48 sm:w-56"
                >
                  <div className="rounded-lg overflow-hidden w-full h-[300px] sm:h-[350px] shadow-2xl animate-float">
                    <img 
                      src="https://susavocado.com/12_Lando_Tag9Sml.png" 
                      alt="Lando Norris Card" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="mt-4 w-full glass-panel border border-green-500/30 rounded-lg p-3 text-center shadow-lg">
                    <div className="text-neon-green font-bold text-sm mb-1 font-righteous">LANDO NORRIS</div>
                    <div className="text-gray-400 text-xs font-mono border-t border-green-900/50 pt-1">
                      2025 TOPPS CHROME <br /> HELMET COLLECTION <br /> 75TH ANNIV REFRACTOR 40/75 <br /> TAG 9
                    </div>
                  </div>
                </motion.div>

                {/* Card 2 */}
                <motion.div 
                  initial={{ rotateY: 180, scale: 0.8, opacity: 0 }}
                  whileInView={{ rotateY: 0, scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, type: 'spring', delay: 0.2 }}
                  className="flex flex-col items-center w-48 sm:w-56"
                >
                  <div className="rounded-lg overflow-hidden w-full h-[300px] sm:h-[350px] shadow-2xl animate-float [animation-delay:0.5s]">
                    <img 
                      src="https://susavocado.com/12_Kimi_Slabsml.png" 
                      alt="Kimi Antonelli Card" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="mt-4 w-full glass-panel border border-green-500/30 rounded-lg p-3 text-center shadow-lg">
                    <div className="text-neon-green font-bold text-sm mb-1 font-righteous">KIMI ANTONELLI</div>
                    <div className="text-gray-400 text-xs font-mono border-t border-green-900/50 pt-1">
                      2026 TOPPS NOW F1 #18 <br /> KIMI ANTONELLI <br /> CGC PRISTINE 10
                    </div>
                  </div>
                </motion.div>
              </div>
              )}

              <p className="text-sm text-gray-500">
                Enter your unique code below to redeem. Codes may only be used once. Codes are valid through 2026, so if this month doesn't have what you're looking for, hang on to your code and check back next month for a new set of cards. Winner will choose their card via email after notification.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-auto px-2 relative z-30 space-y-4">
              <div className="relative">
                <input 
                  type="text" 
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className={cn(
                    "bg-black border border-[#333] text-neon-green w-full py-3 pl-10 pr-4 rounded-lg focus:outline-none focus:border-neon-green transition-all font-mono",
                    isValid === false && "border-error-red text-error-red",
                    isValid === true && "border-neon-green"
                  )}
                  placeholder="ENTER CODE" 
                  required 
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#444]">
                  {isValidating ? (
                    <Loader2 className="w-5 h-5 animate-spin text-neon-green" />
                  ) : isValid === true ? (
                    <Check className="w-5 h-5 text-neon-green" />
                  ) : isValid === false ? (
                    <X className="w-5 h-5 text-error-red" />
                  ) : (
                    <Barcode className="w-5 h-5" />
                  )}
                </div>
              </div>
              
              {validationMessage && (
                <div className={cn(
                  "text-xs font-bold pl-2",
                  isValid ? "text-neon-green" : "text-error-red"
                )}>
                  {validationMessage}
                </div>
              )}

              <p className="text-xs text-gray-500 pl-1">
                Code not working? Keep filling out the form, sometimes it just needs min to think (don't we all). If it still doesn't work, message susAvocado_Pulls on IG. No purchase necessary. <a href="https://docs.google.com/document/d/1-bqMou7ib0vncZm9iPt6in2-2uAFgHUgF8PC9Yt7IkI/edit?usp=sharing" target="_blank" className="text-neon-green hover:text-white transition-colors underline">See Official Rules</a>
              </p>

              <div className="relative">
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-black border border-[#333] text-neon-green w-full py-3 pl-10 pr-4 rounded-lg focus:outline-none focus:border-neon-green transition-all"
                  placeholder="Name" 
                  required 
                />
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#444]" />
              </div>

              <div className="relative">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black border border-[#333] text-neon-green w-full py-3 pl-10 pr-4 rounded-lg focus:outline-none focus:border-neon-green transition-all"
                  placeholder="Email" 
                  required 
                />
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#444]" />
              </div>

              <div className="relative">
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="bg-black border border-[#333] text-neon-green w-full py-3 pl-10 pr-4 rounded-lg focus:outline-none focus:border-neon-green transition-all"
                  placeholder="Whatnot Username" 
                  required
                />
                <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#444]" />
              </div>

              <button 
                type="submit" 
                disabled={!isValid || isSubmitting}
                className="w-full py-4 rounded-xl bg-linear-to-br from-[#1a4d1a] to-[#2e8b2e] border border-neon-green text-white font-bold uppercase tracking-widest transition-all hover:translate-y-[-2px] hover:shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:from-[#2e8b2e] hover:to-neon-green hover:text-black disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:filter-grayscale disabled:shadow-none flex items-center justify-center gap-2"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Enter to Win"}
              </button>

              <div className="text-[0.75rem] text-center mt-3 text-[#666] font-mono">
                {systemStatus}
              </div>
            </form>
          </motion.div>

          {/* Previous Winners Section */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 w-full text-center"
          >
            <div className="flex items-center justify-center gap-2 sm:gap-3 mb-8 w-full">
              <div className="h-[1px] w-6 sm:w-12 bg-green-900/50 flex-shrink-1"></div>
              <h2 className="text-xl sm:text-2xl text-white font-righteous uppercase tracking-wider flex items-center justify-center gap-1.5 sm:gap-2 text-center">
                <Star className="w-4 h-4 sm:w-5 h-5 text-neon-green flex-shrink-0" /> Previous Winners <Star className="w-4 h-4 sm:w-5 h-5 text-neon-green flex-shrink-0" />
              </h2>
              <div className="h-[1px] w-6 sm:w-12 bg-green-900/50 flex-shrink-1"></div>
            </div>

            <div className="space-y-4 w-full">
              {[
                {
                  month: "2026 Skunk Show Finale",
                  winner: "TBD",
                  cardName: "Join SusAvocado on Whatnot January 6 at 9:30pm EST to see the winner!",
                  imageUrl: ""
                },
                {
                  month: "November 2026",
                  winner: "MaddoxBreaks",
                  cardName: "Lando Norris 2025 Topps Chrome Helmet Collection 75th Anniv Refractor 40/75 TAG 9",
                  imageUrl: "https://susavocado.com/12_Lando_Tag9Sml.png"
                },
                {
                  month: "October 2026",
                  winner: "thecarboncollective",
                  cardName: "George Russell 2025 Topps Logofractor Yellow Refractor 62/75 TAG 10",
                  imageUrl: "https://susavocado.com/08_GRTagSlab.png"
                },
                {
                  month: "September 2026",
                  winner: "Heeeresjohnny",
                  cardName: "Sulley 2025 Disney Sapphire 11/99 Green PSA 10",
                  imageUrl: "https://susavocado.com/07_SulleySlab.png"
                },
                {
                  month: "August 2026",
                  winner: "Badbatsy",
                  cardName: '"Stone Cold" Steve Austin 2025 Topps Finest WWE Rare Attitude 10/10',
                  imageUrl: "https://susavocado.com/08_StoneColdFinest.png"
                },
                {
                  month: "July 2026",
                  winner: "dp2121",
                  cardName: "Liv Morgan 2017 Topps WWE NXT ON-CARD AUTO",
                  imageUrl: "https://susavocado.com/04_LivMorganAuto.png"
                },
                {
                  month: "June 2026",
                  winner: "Dvila21",
                  cardName: "Lord Grigon Debut 2025 Disney Sapphire 10/10 PSA 10",
                  imageUrl: "https://susavocado.com/06_Grigon%20Slab.png"
                },
                {
                  month: "May 2026",
                  winner: "Zholdren",
                  cardName: "Lando Norris 2024 Finest Formula Black Refractor 01/20 PSA 9",
                  imageUrl: "https://susavocado.com/02_Lando20.png"
                },
                {
                  month: "April 2026",
                  winner: "racingonice18",
                  cardName: "2000 INKWORKS The Simpsons #66 KISS MY... SGC 9.5",
                  imageUrl: "https://susavocado.com/04_BartSimpsonSlab.png"
                },
                {
                  month: "March 2026",
                  winner: "RumsonSportsCards",
                  cardName: "Joy Disney Sapphire /15 PSA 10",
                  imageUrl: "https://susavocado.com/03_JoyPSA10.png"
                },
                {
                  month: "February 2026",
                  winner: "Thomau5",
                  cardName: "Charles LeClerc 2024 Sapphire /25 PSA 9",
                  imageUrl: "https://susavocado.com/02_CharlesPSA9.png"
                },
              ].map((winner, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-panel border border-[#333] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-center sm:justify-start text-center sm:text-left gap-3 sm:gap-5 hover:border-neon-green/30 transition-colors group"
                >
                  <div className="w-20 h-24 sm:w-16 sm:h-20 rounded-lg overflow-hidden flex-shrink-0 border border-green-900/30 group-hover:border-neon-green/50 transition-colors flex items-center justify-center bg-gray-900/50 mx-auto sm:mx-0">
                    {winner.imageUrl ? (
                      <img 
                        src={winner.imageUrl} 
                        alt={winner.cardName} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <span className="text-gray-700 text-3xl font-bold font-mono">?</span>
                    )}
                  </div>
                  <div className="flex-grow min-w-0 flex flex-col items-center sm:items-start text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start mb-1">
                      <span className="text-neon-green text-[10px] font-bold uppercase tracking-widest font-mono">
                        {winner.month}
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-sm mb-1 group-hover:text-neon-green transition-colors text-center sm:text-left">
                      {winner.cardName}
                    </h3>
                    <div className="flex items-center justify-center sm:justify-start gap-2">
                      <div className="w-4 h-4 rounded-full bg-green-900/50 flex items-center justify-center">
                        <User className="w-2.5 h-2.5 text-neon-green" />
                      </div>
                      <span className="text-gray-400 text-xs">
                        Won by <span className="text-white font-medium">{winner.winner}</span>
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-500 text-xs italic">
                New winners announced monthly. Check your email for notification!
              </p>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-600 border-t border-gray-900 relative z-10">
        <p className="text-sm">© 2026 Skunk Redemptions. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-4 text-green-700">
          <Ticket className="w-4 h-4" />
          <Star className="w-4 h-4" />
          <Ticket className="w-4 h-4" />
        </div>
      </footer>

      {/* Success Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#111] border border-neon-green rounded-2xl max-w-md w-full p-8 text-center relative overflow-hidden"
            >
              <div className="w-20 h-20 bg-green-900/50 rounded-full flex items-center justify-center mx-auto mb-6 border border-neon-green shadow-[0_0_20px_rgba(57,255,20,0.3)]">
                <Check className="w-10 h-10 text-neon-green" />
              </div>

              <h3 className="text-3xl font-bold text-white mb-2 font-righteous">YOU'RE IN!</h3>
              <p className="text-gray-400 mb-6">
                Code accepted for the <span className="text-neon-green font-bold">Monthly SusAvocado Skunk Redemption</span>.<br />
                Good luck, <span className="text-white">{name}</span>!
              </p>

              <button 
                onClick={closeModal}
                className="bg-gray-800 hover:bg-gray-700 text-white w-full py-3 rounded-lg font-bold uppercase tracking-wide transition-colors"
              >
                Close
              </button>

              <div className="absolute top-4 left-4 text-green-500 opacity-20"><Ticket className="w-6 h-6 animate-spin" /></div>
              <div className="absolute bottom-4 right-4 text-green-500 opacity-20"><Star className="w-6 h-6 animate-spin" /></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
