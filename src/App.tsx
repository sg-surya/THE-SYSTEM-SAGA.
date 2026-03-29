import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  Code, 
  LineChart, 
  Cpu, 
  Globe, 
  Brain, 
  ArrowRight, 
  Zap,
  Star,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Play,
  Lock,
  Monitor,
  HardDrive,
  MousePointer2
} from 'lucide-react';

// --- TYPES ---
type View = 'landing' | 'hub' | 'game' | 'level-select' | 'summary';

interface Level {
  id: number;
  title: string;
  description: string;
  xpReward: number;
  learningContent?: {
    title: string;
    text: string;
    icon?: React.ReactNode;
  }[];
}

interface Course {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  locked: boolean;
  color: string;
  levels: Level[];
}

// --- CONSTANTS ---
const COURSES: Course[] = [
  { 
    id: 'basics', 
    title: 'Computer Basics', 
    icon: <Cpu className="w-10 h-10" />, 
    description: 'Master Hardware, CPU cycles, and Internal processes.', 
    locked: false, 
    color: 'var(--color-primary)',
    levels: [
      { 
        id: 1, 
        title: 'Day 1: Intro to Computers', 
        description: 'Definition, Uses, Characteristics, and History.', 
        xpReward: 100,
        learningContent: [
          { 
            title: 'What is a Computer?', 
            text: 'An electronic machine that follows our commands. It makes our lives easier by processing data at lightning speed.',
            icon: <Monitor className="w-16 h-16 text-[var(--color-primary)]" />
          },
          { 
            title: 'Daily Life Examples', 
            text: 'Mobiles, ATM machines, and even Calculators are types of computers we use every day.',
            icon: <Globe className="w-16 h-16 text-[var(--color-secondary)]" />
          },
          { 
            title: 'Why We Need Them?', 
            text: 'From Banking and Shopping to Education and Entertainment, computers are everywhere.',
            icon: <Zap className="w-16 h-16 text-[var(--color-tertiary)]" />
          },
          { 
            title: 'Characteristics', 
            text: 'Speed, Accuracy, Storage, Diligence (never gets tired), and Versatility.',
            icon: <Brain className="w-16 h-16 text-[var(--color-primary)]" />
          },
          { 
            title: 'History & Evolution', 
            text: 'From the ancient Abacus to massive Vacuum Tube computers, and now modern AI-powered systems.',
            icon: <Cpu className="w-16 h-16 text-[var(--color-secondary)]" />
          }
        ]
      },
      { 
        id: 2, 
        title: 'Day 2: Parts of Computer', 
        description: 'Visible parts, starting up, and Peripherals.', 
        xpReward: 150,
        learningContent: [
          {
            title: 'Main Visible Parts',
            text: 'Monitor (Screen), CPU Cabinet (Main Box), Keyboard (Typing), and Mouse (Pointer).',
            icon: <Monitor className="w-16 h-16" />
          },
          {
            title: 'Starting Up',
            text: 'Learn the proper way to power on/off your system to keep the hardware healthy.',
            icon: <Zap className="w-16 h-16" />
          },
          {
            title: 'External Ports',
            text: 'USB for pen drives, VGA/HDMI for monitors, and Audio jacks for sound.',
            icon: <Cpu className="w-16 h-16" />
          },
          {
            title: 'Peripherals',
            text: 'Extra devices like Printers, Scanners, and Webcams that expand what your computer can do.',
            icon: <MousePointer2 className="w-16 h-16" />
          }
        ]
      },
      { 
        id: 3, 
        title: 'Day 3: Input & Output', 
        description: 'How we interact with the system.', 
        xpReward: 200,
        learningContent: [
          {
            title: 'Input Devices',
            text: 'Devices we use to give instructions: Keyboard, Mouse, Mic, and Scanner.',
            icon: <MousePointer2 className="w-16 h-16" />
          },
          {
            title: 'Output Devices',
            text: 'How the computer talks back: Monitor, Printer, and Speakers.',
            icon: <Monitor className="w-16 h-16" />
          },
          {
            title: 'Hybrid Devices',
            text: 'Some devices do both, like Touch Screens and Headsets with Microphones.',
            icon: <Zap className="w-16 h-16" />
          }
        ]
      },
      { 
        id: 4, 
        title: 'Day 4: Inside the CPU', 
        description: 'The internal anatomy of the brain.', 
        xpReward: 250,
        learningContent: [
          {
            title: 'The Motherboard',
            text: 'The largest green board where everything connects. It is the spine of the computer.',
            icon: <Cpu className="w-16 h-16" />
          },
          {
            title: 'The Processor',
            text: 'The actual brain chip (Intel/AMD) that does all the thinking.',
            icon: <Brain className="w-16 h-16" />
          },
          {
            title: 'Memory & Storage',
            text: 'RAM for temporary work and HDD/SSD for permanent file storage.',
            icon: <HardDrive className="w-16 h-16" />
          },
          {
            title: 'Power & Cooling',
            text: 'SMPS provides electricity, while fans keep the components cool.',
            icon: <Zap className="w-16 h-16" />
          }
        ]
      },
      { 
        id: 5, 
        title: 'Day 5: Memory & Storage', 
        description: 'RAM, ROM, and Storage units.', 
        xpReward: 300,
        learningContent: [
          {
            title: 'Primary Memory',
            text: 'RAM (Temporary study table) vs ROM (Permanent startup instructions).',
            icon: <Brain className="w-16 h-16" />
          },
          {
            title: 'Secondary Storage',
            text: 'Hard Disks, SSDs, Pen Drives, and Memory Cards for keeping your data forever.',
            icon: <HardDrive className="w-16 h-16" />
          },
          {
            title: 'Units of Storage',
            text: 'Bit (0/1), Byte (8 bits), KB, MB, GB, and TB. 1 GB = 1024 MB.',
            icon: <Code className="w-16 h-16" />
          }
        ]
      },
      { 
        id: 6, 
        title: 'Day 6: CPU Processing', 
        description: 'ALU, CU, and the Processing Flow.', 
        xpReward: 350,
        learningContent: [
          {
            title: 'The Brain Components',
            text: 'ALU (Math & Logic), CU (The Manager), and Registers (Fast local storage).',
            icon: <Brain className="w-16 h-16" />
          },
          {
            title: 'Processing Flow',
            text: 'Input -> Process (CPU) -> Output. Like a factory turning raw materials into products.',
            icon: <Zap className="w-16 h-16" />
          }
        ]
      },
      { 
        id: 7, 
        title: 'Day 7: Software & OS', 
        description: 'Hardware vs Software and the OS.', 
        xpReward: 400,
        learningContent: [
          {
            title: 'Hardware vs Software',
            text: 'Hardware is the Body (Physical). Software is the Mind (Instructions).',
            icon: <Monitor className="w-16 h-16" />
          },
          {
            title: 'System Software',
            text: 'Operating Systems (Windows, Linux) and Drivers that keep the hardware running.',
            icon: <Terminal className="w-16 h-16" />
          },
          {
            title: 'Application Software',
            text: 'Apps you use for work or fun: MS Office, Chrome, and Games.',
            icon: <Code className="w-16 h-16" />
          },
          {
            title: 'The OS: The Boss',
            text: 'Manages memory, files, security, and provides the interface you see.',
            icon: <Brain className="w-16 h-16" />
          }
        ]
      },
    ]
  },
  { 
    id: 'os', 
    title: 'Operating Systems', 
    icon: <Monitor className="w-10 h-10" />, 
    description: 'Kernel, Scheduling, and File Systems management.', 
    locked: true, 
    color: 'var(--color-secondary)',
    levels: [
      { 
        id: 1, 
        title: 'Kernel Space', 
        description: 'The heart of the OS.', 
        xpReward: 250,
        learningContent: [
          {
            title: 'The Bridge',
            text: 'The Kernel is the core part of an OS. It manages communication between hardware and software.',
            icon: <Zap className="w-16 h-16 text-[var(--color-secondary)]" />
          },
          {
            title: 'Resource Manager',
            text: 'It decides which program gets to use the CPU and how much RAM they can have.',
            icon: <Brain className="w-16 h-16 text-[var(--color-primary)]" />
          }
        ]
      },
      { id: 2, title: 'Process Scheduling', description: 'Managing CPU time.', xpReward: 300 },
    ]
  },
  { 
    id: 'python', 
    title: 'Python Mastery', 
    icon: <Terminal className="w-10 h-10" />, 
    description: 'Logic, Scripts, and Automation through code.', 
    locked: true, 
    color: 'var(--color-tertiary)',
    levels: [
      { id: 1, title: 'Hello World', description: 'Your first script.', xpReward: 50 },
      { id: 2, title: 'Variables & Types', description: 'Storing data.', xpReward: 100 },
    ]
  },
  { 
    id: 'web-basics', 
    title: 'Web Basics', 
    icon: <Globe className="w-10 h-10" />, 
    description: 'HTTP, DNS, and how the internet actually works.', 
    locked: true, 
    color: '#FF00FF',
    levels: [
      { id: 1, title: 'HTTP Protocol', description: 'Request & Response.', xpReward: 150 },
    ]
  },
  { 
    id: 'web-dev', 
    title: 'Full Stack Dev', 
    icon: <Code className="w-10 h-10" />, 
    description: 'Building modern apps with React and Node.', 
    locked: true, 
    color: '#00FFFF',
    levels: [
      { id: 1, title: 'React Components', description: 'Building UI.', xpReward: 200 },
    ]
  },
  { 
    id: 'ai', 
    title: 'AI & Prompts', 
    icon: <Brain className="w-10 h-10" />, 
    description: 'Generative AI, LLMs, and Prompt Engineering.', 
    locked: true, 
    color: '#FFFFFF',
    levels: [
      { id: 1, title: 'Prompt Engineering', description: 'Talking to AI.', xpReward: 150 },
    ]
  },
];

// --- COMPONENTS ---

const HardwareGame = ({ onComplete }: { onComplete: (xp: number) => void }) => {
  const [score, setScore] = useState(0);
  const [currentPart, setCurrentPart] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const parts = [
    { name: 'CPU', description: 'The Brain of the computer. Processes all instructions.', icon: <Cpu className="w-16 h-16" /> },
    { name: 'RAM', description: 'Short-term memory. Stores data for active processes.', icon: <Zap className="w-16 h-16" /> },
    { name: 'Hard Drive', description: 'Long-term storage. Keeps your files even when off.', icon: <HardDrive className="w-16 h-16" /> },
    { name: 'Motherboard', description: 'The spine. Connects all parts together.', icon: <Monitor className="w-16 h-16" /> },
  ];

  const options = [...parts].sort(() => Math.random() - 0.5);

  const handleAnswer = (name: string) => {
    if (name === parts[currentPart].name) {
      setScore(s => s + 1);
      setFeedback('correct');
      setTimeout(() => {
        if (currentPart < parts.length - 1) {
          setCurrentPart(p => p + 1);
          setFeedback(null);
        } else {
          onComplete(100);
        }
      }, 1000);
    } else {
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white brutal-border brutal-shadow max-w-2xl w-full mx-auto">
      <div className="mb-8 text-center">
        <div className="font-display font-black text-sm uppercase tracking-widest mb-2 opacity-50">Level 01: Hardware Anatomy</div>
        <h3 className="font-display text-4xl font-black uppercase mb-4">Identify the Part</h3>
        <div className="w-full bg-gray-200 h-4 brutal-border mb-8">
          <div 
            className="bg-[var(--color-primary)] h-full transition-all duration-500" 
            style={{ width: `${((currentPart + 1) / parts.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="relative mb-12 p-12 bg-[var(--color-neutral)] brutal-border w-full flex items-center justify-center">
        <motion.div 
          key={currentPart}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center"
        >
          <div className="mb-6">{parts[currentPart].icon}</div>
          <p className="text-center font-bold text-lg uppercase tracking-tight max-w-xs">
            "{parts[currentPart].description}"
          </p>
        </motion.div>

        <AnimatePresence>
          {feedback && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.5 }}
              className={`absolute inset-0 flex items-center justify-center z-20 ${feedback === 'correct' ? 'bg-[var(--color-primary)]/90' : 'bg-red-500/90'}`}
            >
              {feedback === 'correct' ? (
                <CheckCircle2 className="w-32 h-32 text-black" />
              ) : (
                <XCircle className="w-32 h-32 text-white" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
        {options.map((opt) => (
          <button
            key={opt.name}
            onClick={() => handleAnswer(opt.name)}
            className="p-4 brutal-border font-display font-black uppercase tracking-widest hover:bg-black hover:text-white transition-colors text-lg"
          >
            {opt.name}
          </button>
        ))}
      </div>
    </div>
  );
};

const FetchExecuteGame = ({ onComplete }: { onComplete: (xp: number) => void }) => {
  const [step, setStep] = useState(0);

  const steps = [
    { id: 'fetch', title: 'Fetch', desc: 'CPU gets instruction from RAM.', component: 'RAM -> CPU' },
    { id: 'decode', title: 'Decode', desc: 'Control Unit figures out what to do.', component: 'Control Unit' },
    { id: 'execute', title: 'Execute', desc: 'ALU performs the operation.', component: 'ALU' },
    { id: 'store', title: 'Store', desc: 'Result is saved back to RAM.', component: 'CPU -> RAM' },
  ];

  const nextStep = () => {
    if (step < steps.length - 1) {
      setStep(s => s + 1);
    } else {
      onComplete(150);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white brutal-border brutal-shadow max-w-3xl w-full mx-auto">
      <div className="mb-8 text-center">
        <div className="font-display font-black text-sm uppercase tracking-widest mb-2 opacity-50">Level 02: Fetch-Execute Cycle</div>
        <h3 className="font-display text-4xl font-black uppercase mb-4">The CPU Heartbeat</h3>
      </div>

      <div className="grid grid-cols-2 gap-8 w-full mb-12">
        <div className={`p-8 brutal-border ${step === 0 || step === 3 ? 'bg-[var(--color-primary)]' : 'bg-gray-100'}`}>
          <div className="font-display font-black text-2xl uppercase mb-2">RAM</div>
          <div className="flex gap-2">
            <div className="w-full h-4 bg-black/20"></div>
            <div className="w-full h-4 bg-black/20"></div>
          </div>
        </div>
        <div className={`p-8 brutal-border relative ${step > 0 && step < 3 ? 'bg-[var(--color-secondary)]' : 'bg-gray-100'}`}>
          <div className="font-display font-black text-2xl uppercase mb-2">CPU</div>
          <div className="grid grid-cols-2 gap-2">
            <div className={`p-2 border-2 border-black text-[10px] font-bold ${step === 1 ? 'bg-white' : ''}`}>CONTROL UNIT</div>
            <div className={`p-2 border-2 border-black text-[10px] font-bold ${step === 2 ? 'bg-white' : ''}`}>ALU</div>
          </div>
          {step === 0 && <motion.div animate={{ x: [-100, 0] }} className="absolute left-0 top-1/2 w-8 h-8 bg-black rounded-full"></motion.div>}
          {step === 3 && <motion.div animate={{ x: [0, -100] }} className="absolute left-0 top-1/2 w-8 h-8 bg-black rounded-full"></motion.div>}
        </div>
      </div>

      <div className="w-full p-8 bg-black text-white brutal-border mb-8">
        <h4 className="font-display text-2xl font-black uppercase text-[var(--color-primary)] mb-2">{steps[step].title}</h4>
        <p className="font-bold uppercase tracking-tight opacity-80">{steps[step].desc}</p>
      </div>

      <button 
        onClick={nextStep}
        className="w-full py-6 bg-[var(--color-tertiary)] text-white font-display font-black text-2xl uppercase tracking-widest brutal-border hover:bg-black transition-colors"
      >
        {step === steps.length - 1 ? 'Complete Cycle' : 'Next Phase'}
      </button>
    </div>
  );
};

const BinaryGame = ({ onComplete }: { onComplete: (xp: number) => void }) => {
  const [currentValue, setCurrentValue] = useState(0);
  const [targetValue, setTargetValue] = useState(Math.floor(Math.random() * 15) + 1);
  const [bits, setBits] = useState([0, 0, 0, 0]); // 4 bits for simplicity (0-15)

  const toggleBit = (index: number) => {
    const newBits = [...bits];
    newBits[index] = newBits[index] === 0 ? 1 : 0;
    setBits(newBits);
    
    // Calculate new value
    const newValue = newBits.reduce((acc, bit, i) => acc + bit * Math.pow(2, 3 - i), 0);
    setCurrentValue(newValue);

    if (newValue === targetValue) {
      setTimeout(() => {
        onComplete(200);
      }, 1000);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white brutal-border brutal-shadow max-w-2xl w-full mx-auto">
      <div className="mb-8 text-center">
        <div className="font-display font-black text-sm uppercase tracking-widest mb-2 opacity-50">Level 03: Binary Basics</div>
        <h3 className="font-display text-4xl font-black uppercase mb-4">The Language of Circuits</h3>
      </div>

      <div className="mb-12 p-8 bg-black text-white brutal-border w-full text-center">
        <div className="text-xs uppercase font-black opacity-50 mb-2">Target Decimal</div>
        <div className="text-7xl font-display font-black text-[var(--color-primary)]">{targetValue}</div>
      </div>

      <div className="flex gap-4 mb-12">
        {bits.map((bit, i) => (
          <div key={i} className="flex flex-col items-center gap-4">
            <button
              onClick={() => toggleBit(i)}
              className={`w-20 h-24 brutal-border font-display font-black text-4xl flex items-center justify-center transition-all ${bit === 1 ? 'bg-[var(--color-secondary)] text-white translate-y-[-4px] brutal-shadow' : 'bg-gray-100'}`}
            >
              {bit}
            </button>
            <div className="font-black text-xs opacity-40">2^{3-i} ({Math.pow(2, 3-i)})</div>
          </div>
        ))}
      </div>

      <div className="w-full p-6 brutal-border bg-[var(--color-neutral)] flex justify-between items-center">
        <div className="font-display font-black uppercase">Current Value:</div>
        <div className={`text-4xl font-display font-black ${currentValue === targetValue ? 'text-green-500' : ''}`}>
          {currentValue}
        </div>
      </div>
      
      {currentValue === targetValue && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 text-2xl font-display font-black uppercase text-green-600"
        >
          Match Confirmed!
        </motion.div>
      )}
    </div>
  );
};

const LevelRunner = ({ 
  level, 
  onComplete 
}: { 
  level: Level, 
  onComplete: (xp: number) => void 
}) => {
  const [mode, setMode] = useState<'learning' | 'challenge'>('learning');
  const [slideIndex, setSlideIndex] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (mode !== 'learning') return;
      
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        advanceSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
        if (slideIndex > 0) {
          setSlideIndex(s => s - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, slideIndex, level.learningContent]);

  const advanceSlide = () => {
    setIsGlitching(true);
    // Add a system log message
    const messages = [
      "DECRYPTING DATA...",
      "FETCHING NEXT SECTOR...",
      "SYNCHRONIZING KERNEL...",
      "UPLOADING KNOWLEDGE...",
      "ACCESSING MEMORY..."
    ];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    window.dispatchEvent(new CustomEvent('system-log', { detail: randomMsg }));

    setTimeout(() => {
      setIsGlitching(false);
      if (slideIndex < level.learningContent!.length - 1) {
        setSlideIndex(s => s + 1);
      } else {
        setMode('challenge');
      }
    }, 150);
  };

  if (!level.learningContent) {
    // Fallback if no learning content
    return <ChallengeRouter level={level} onComplete={onComplete} />;
  }

  if (mode === 'learning') {
    const slide = level.learningContent[slideIndex];
    const progress = ((slideIndex + 1) / level.learningContent.length) * 100;

    return (
      <div className="max-w-4xl w-full mx-auto relative">
        {/* Decorative Background Elements */}
        <div className="absolute -top-12 -left-12 w-32 h-32 brutal-border bg-[var(--color-primary)] opacity-20 -rotate-12 pointer-events-none"></div>
        <div className="absolute -bottom-12 -right-12 w-48 h-48 brutal-border bg-[var(--color-secondary)] opacity-20 rotate-6 pointer-events-none"></div>
        
        {/* Progress Bar */}
        <div className="w-full h-6 bg-white brutal-border mb-8 relative overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-black"
          />
          <div className="absolute inset-0 flex items-center justify-center mix-blend-difference text-white font-display font-black text-[10px] uppercase tracking-widest">
            System Learning: {Math.round(progress)}% Complete
          </div>
        </div>

        <motion.div 
          key={slideIndex}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ 
            opacity: isGlitching ? 0.5 : 1, 
            scale: isGlitching ? 1.02 : 1, 
            y: 0,
            x: isGlitching ? [0, -5, 5, 0] : 0
          }}
          exit={{ opacity: 0, scale: 1.05, y: -20 }}
          className="bg-white brutal-border brutal-shadow p-8 md:p-16 flex flex-col items-center text-center relative overflow-hidden"
        >
          {isGlitching && (
            <div className="absolute inset-0 bg-black opacity-10 z-50 pointer-events-none animate-pulse"></div>
          )}
          {/* Slide Counter */}
          <div className="absolute top-6 right-6 font-display font-black text-sm uppercase opacity-40">
            Concept {slideIndex + 1} // {level.learningContent.length}
          </div>

          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="mb-12 p-10 brutal-border bg-[var(--color-neutral)] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative group cursor-help"
          >
            <div className="absolute inset-0 bg-[var(--color-primary)] opacity-0 group-hover:opacity-10 transition-opacity"></div>
            {slide.icon || <Brain className="w-24 h-24" />}
          </motion.div>

          <h3 className="font-display text-5xl md:text-7xl font-black uppercase mb-8 tracking-tighter leading-none">
            {slide.title}
          </h3>
          
          <div className="w-24 h-2 bg-black mb-8"></div>

          <p className="text-xl md:text-3xl font-bold mb-16 opacity-80 leading-tight max-w-2xl">
            {slide.text}
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 w-full">
            {slideIndex > 0 && (
              <button 
                onClick={() => setSlideIndex(s => s - 1)}
                className="flex-1 py-6 brutal-border font-display font-black uppercase text-xl hover:bg-gray-100 transition-all hover:translate-x-[-4px] hover:translate-y-[-4px] hover:brutal-shadow-sm"
              >
                Previous
              </button>
            )}
            <button 
              onClick={advanceSlide}
              className="flex-[2] py-6 bg-black text-white brutal-border font-display font-black uppercase text-2xl hover:bg-[var(--color-primary)] hover:text-black transition-all hover:translate-x-[-4px] hover:translate-y-[-4px] hover:brutal-shadow-sm"
            >
              {slideIndex < level.learningContent!.length - 1 ? 'Next Concept' : 'Start Challenge'}
            </button>
          </div>

          {/* Decorative Corner */}
          <div className="absolute bottom-4 left-4 w-4 h-4 bg-black"></div>
        </motion.div>

        {/* Interaction Hint */}
        <div className="mt-8 text-center font-display font-black text-[10px] uppercase opacity-30 tracking-[0.2em] animate-pulse">
          Press [Space] or [Enter] to advance
        </div>
      </div>
    );
  }

  return <ChallengeRouter level={level} onComplete={onComplete} />;
};

const ChallengeRouter = ({ 
  level, 
  onComplete 
}: { 
  level: Level, 
  onComplete: (xp: number) => void 
}) => {
  // Mapping games to the new 7-day syllabus
  if (level.id === 1) return <IntroQuiz onComplete={onComplete} />;
  if (level.id === 2) return <HardwareGame onComplete={onComplete} />;
  if (level.id === 3) return <InputOutputGame onComplete={onComplete} />;
  if (level.id === 4) return <InsideCPUGame onComplete={onComplete} />;
  if (level.id === 5) return <BinaryGame onComplete={onComplete} />;
  if (level.id === 6) return <FetchExecuteGame onComplete={onComplete} />;
  if (level.id === 7) return <SoftwareOSGame onComplete={onComplete} />;
  
  return (
    <div className="p-12 brutal-border bg-white text-center">
      <h3 className="font-display text-4xl font-black uppercase mb-4">Under Construction</h3>
      <p className="font-bold uppercase tracking-tight mb-8">This mission is being deployed by the system kernel.</p>
    </div>
  );
};

// --- NEW MINI GAMES FOR SYLLABUS ---

const IntroQuiz = ({ onComplete }: { onComplete: (xp: number) => void }) => {
  const [step, setStep] = useState(0);
  const questions = [
    { q: "Is a smartphone a type of computer?", a: true },
    { q: "Does a computer get tired like humans?", a: false },
    { q: "Can computers store millions of files?", a: true }
  ];

  const handleAnswer = (val: boolean) => {
    if (val === questions[step].a) {
      if (step < questions.length - 1) setStep(s => s + 1);
      else onComplete(100);
    }
  };

  return (
    <div className="p-12 brutal-border bg-white text-center max-w-xl mx-auto">
      <h3 className="font-display text-3xl font-black uppercase mb-8">{questions[step].q}</h3>
      <div className="flex gap-4">
        <button onClick={() => handleAnswer(true)} className="flex-1 py-4 bg-[var(--color-primary)] brutal-border font-display font-black uppercase">YES</button>
        <button onClick={() => handleAnswer(false)} className="flex-1 py-4 bg-red-500 text-white brutal-border font-display font-black uppercase">NO</button>
      </div>
    </div>
  );
};

const InputOutputGame = ({ onComplete }: { onComplete: (xp: number) => void }) => {
  const [items, setItems] = useState([
    { name: 'Keyboard', type: 'input' },
    { name: 'Monitor', type: 'output' },
    { name: 'Printer', type: 'output' },
    { name: 'Mouse', type: 'input' }
  ].sort(() => Math.random() - 0.5));
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleChoice = (choice: 'input' | 'output') => {
    if (choice === items[currentIndex].type) {
      if (currentIndex < items.length - 1) setCurrentIndex(c => c + 1);
      else onComplete(200);
    }
  };

  return (
    <div className="p-12 brutal-border bg-white text-center max-w-xl mx-auto">
      <div className="text-xs font-black uppercase opacity-50 mb-2">Classify the Device</div>
      <h3 className="font-display text-5xl font-black uppercase mb-12">{items[currentIndex].name}</h3>
      <div className="flex gap-4">
        <button onClick={() => handleChoice('input')} className="flex-1 py-6 bg-[var(--color-secondary)] text-white brutal-border font-display font-black uppercase text-2xl">INPUT</button>
        <button onClick={() => handleChoice('output')} className="flex-1 py-6 bg-[var(--color-tertiary)] text-white brutal-border font-display font-black uppercase text-2xl">OUTPUT</button>
      </div>
    </div>
  );
};

const InsideCPUGame = ({ onComplete }: { onComplete: (xp: number) => void }) => {
  return (
    <div className="p-12 brutal-border bg-white text-center max-w-xl mx-auto">
      <Cpu className="w-24 h-24 mx-auto mb-8 animate-spin-slow" />
      <h3 className="font-display text-3xl font-black uppercase mb-4">CPU Diagnostic</h3>
      <p className="font-bold uppercase mb-8">Click the core to initialize the system.</p>
      <button onClick={() => onComplete(250)} className="w-full py-4 bg-black text-white brutal-border font-display font-black uppercase hover:bg-[var(--color-primary)] hover:text-black transition-colors">
        Initialize Core
      </button>
    </div>
  );
};

const SoftwareOSGame = ({ onComplete }: { onComplete: (xp: number) => void }) => {
  return (
    <div className="p-12 brutal-border bg-white text-center max-w-xl mx-auto">
      <Terminal className="w-24 h-24 mx-auto mb-8" />
      <h3 className="font-display text-3xl font-black uppercase mb-4">OS Boot Sequence</h3>
      <p className="font-bold uppercase mb-8">The system is ready for superuser access.</p>
      <button onClick={() => onComplete(400)} className="w-full py-4 bg-[var(--color-primary)] brutal-border font-display font-black uppercase">
        Boot System
      </button>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [activeCourse, setActiveCourse] = useState<string | null>(null);
  const [activeLevel, setActiveLevel] = useState<number | null>(null);
  const [completedLevels, setCompletedLevels] = useState<string[]>([]);
  const [logs, setLogs] = useState<string[]>(['System initialized.', 'Kernel version 1.0.4-saga', 'Awaiting user input...']);

  useEffect(() => {
    const handleSystemLog = (e: any) => {
      setLogs(prev => [e.detail, ...prev.slice(0, 4)]);
    };
    window.addEventListener('system-log', handleSystemLog);
    return () => window.removeEventListener('system-log', handleSystemLog);
  }, []);
  const [xp, setXp] = useState(0);
  const [showRankUp, setShowRankUp] = useState(false);
  const [prevRank, setPrevRank] = useState('New Process');

  useEffect(() => {
    const interval = setInterval(() => {
      const messages = [
        'Optimizing CPU cycles...',
        'RAM allocation successful.',
        'Scanning for malware...',
        'Root access verified.',
        'New process spawned.',
        'Memory leak detected... fixed.',
        'Syncing with cloud kernel...',
        'Knowledge base updated.'
      ];
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      setLogs(prev => [randomMsg, ...prev.slice(0, 4)]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const getRank = (xp: number) => {
    if (xp >= 1000) return 'Superuser';
    if (xp >= 500) return 'Kernel Dev';
    if (xp >= 200) return 'Sys Admin';
    return 'New Process';
  };

  useEffect(() => {
    const currentRank = getRank(xp);
    if (currentRank !== prevRank) {
      setShowRankUp(true);
      setPrevRank(currentRank);
      setTimeout(() => setShowRankUp(false), 3000);
    }
  }, [xp, prevRank]);

  const handleStartCourse = (courseId: string) => {
    setActiveCourse(courseId);
    setView('level-select');
  };

  const handleStartLevel = (levelId: number) => {
    setActiveLevel(levelId);
    setView('game');
  };

  const handleLevelComplete = (rewardXp: number) => {
    const levelKey = `${activeCourse}-${activeLevel}`;
    if (!completedLevels.includes(levelKey)) {
      setCompletedLevels(prev => [...prev, levelKey]);
      setXp(prev => prev + rewardXp);
    }
    setView('summary');
  };

  const isCourseUnlocked = (courseId: string) => {
    const index = COURSES.findIndex(c => c.id === courseId);
    if (index === 0) return true;
    const prevCourse = COURSES[index - 1];
    const prevCourseLevels = prevCourse.levels.map(l => `${prevCourse.id}-${l.id}`);
    return prevCourseLevels.every(l => completedLevels.includes(l));
  };

  const isLevelUnlocked = (courseId: string, levelId: number) => {
    if (levelId === 1) return true;
    return completedLevels.includes(`${courseId}-${levelId - 1}`);
  };

  return (
    <div className="min-h-screen bg-[var(--color-neutral)] font-sans text-[var(--color-ink)] selection:bg-[var(--color-primary)] selection:text-[var(--color-ink)]">
      
      {/* --- RANK UP OVERLAY --- */}
      <AnimatePresence>
        {showRankUp && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
          >
            <div className="bg-[var(--color-primary)] p-12 brutal-border brutal-shadow-lg text-center transform rotate-[-2deg]">
              <div className="font-display font-black text-sm uppercase tracking-widest mb-2">System Upgrade</div>
              <h2 className="font-display text-7xl font-black uppercase mb-4">Rank Up!</h2>
              <div className="bg-black text-white p-4 font-display text-4xl font-black uppercase">
                {getRank(xp)}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- LANDING VIEW --- */}
      {view === 'landing' && (
        <>
          <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-neutral)] brutal-border-b">
            <div className="flex justify-between items-stretch h-20 md:h-24">
              <div className="flex items-center gap-4 px-4 md:px-8 brutal-border-r">
                <div className="w-10 h-10 bg-black text-white flex items-center justify-center font-display font-black text-xl brutal-border border-black">BI</div>
                <span className="font-display font-black text-2xl tracking-tight uppercase">Bhavna</span>
              </div>
              <div className="flex items-stretch">
                <button 
                  onClick={() => setView('hub')}
                  className="px-8 bg-[var(--color-primary)] font-display font-black text-xl uppercase tracking-widest brutal-border-l hover:bg-black hover:text-white transition-colors"
                >
                  Enter Saga
                </button>
              </div>
            </div>
          </nav>

          <section className="min-h-screen pt-24 flex flex-col relative overflow-hidden">
            <div className="flex-1 flex flex-col justify-center p-4 md:p-12">
              <h1 className="font-display font-black uppercase leading-[0.8] tracking-tighter flex flex-col">
                <span className="text-[15vw] text-outline">THE SYSTEM</span>
                <span className="text-[15vw] text-[var(--color-ink)] ml-12">SAGA.</span>
              </h1>
              <div className="mt-12 flex flex-col md:flex-row gap-8 items-start justify-between brutal-border-t pt-8">
                <p className="text-2xl md:text-4xl font-bold max-w-2xl uppercase tracking-tight">
                  A gamified universe to master <br/>
                  <span className="bg-[var(--color-secondary)] text-white px-2">Computer Science</span> from root to superuser.
                </p>
                <button 
                  onClick={() => setView('hub')}
                  className="group flex items-center justify-center w-24 h-24 md:w-32 md:h-32 bg-[var(--color-tertiary)] brutal-border brutal-shadow hover:bg-[var(--color-primary)] transition-colors"
                >
                  <Play className="w-12 h-12 text-white group-hover:text-black" />
                </button>
              </div>
            </div>
          </section>
        </>
      )}

      {/* --- HUB VIEW --- */}
      {view === 'hub' && (
        <div className="pt-24 min-h-screen p-4 md:p-12">
          <div className="flex items-center justify-between mb-12 brutal-border-b pb-8">
            <div>
              <button 
                onClick={() => setView('landing')}
                className="flex items-center gap-2 font-display font-black uppercase tracking-widest text-sm mb-4 hover:text-[var(--color-primary)]"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </button>
              <h2 className="font-display text-6xl md:text-8xl font-black uppercase tracking-tighter">Mission <br/> <span className="text-outline">Control.</span></h2>
            </div>
            <div className="hidden md:block">
              <div className="bg-black text-white p-6 brutal-border brutal-shadow">
                <div className="font-display font-black text-3xl mb-1">{xp} XP</div>
                <div className="font-bold uppercase tracking-widest text-xs opacity-50">Rank: {getRank(xp)}</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.map((course) => {
              const unlocked = isCourseUnlocked(course.id);
              const courseLevels = course.levels.map(l => `${course.id}-${l.id}`);
              const completedCount = courseLevels.filter(l => completedLevels.includes(l)).length;
              const progress = (completedCount / course.levels.length) * 100;

              return (
                <div 
                  key={course.id}
                  className={`p-8 brutal-border brutal-shadow relative group overflow-hidden ${!unlocked ? 'bg-gray-200 opacity-70' : 'bg-white'}`}
                >
                  {!unlocked && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/5 backdrop-blur-[2px]">
                      <Lock className="w-16 h-16 text-black/20" />
                    </div>
                  )}
                  
                  <div className="flex justify-between items-start mb-8">
                    <div 
                      className="w-20 h-20 brutal-border flex items-center justify-center"
                      style={{ backgroundColor: course.color }}
                    >
                      {course.icon}
                    </div>
                    <div className="font-display text-4xl font-black opacity-10">0{COURSES.indexOf(course) + 1}</div>
                  </div>

                  <h3 className="font-display text-3xl font-black uppercase mb-4">{course.title}</h3>
                  <p className="font-bold text-sm uppercase tracking-tight mb-8 opacity-70">{course.description}</p>
                  
                  <div className="mb-6">
                    <div className="flex justify-between text-[10px] font-black uppercase mb-1">
                      <span>Progress</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-100 brutal-border overflow-hidden">
                      <div 
                        className="h-full bg-black transition-all duration-500" 
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t-2 border-black pt-6">
                    <div className="font-bold text-xs uppercase tracking-widest">{course.levels.length} Levels</div>
                    {unlocked ? (
                      <button 
                        onClick={() => handleStartCourse(course.id)}
                        className="bg-black text-white px-6 py-2 font-display font-black uppercase text-sm brutal-border hover:bg-[var(--color-primary)] hover:text-black transition-colors"
                      >
                        Explore
                      </button>
                    ) : (
                      <span className="font-bold text-xs uppercase tracking-widest opacity-40">Locked</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* --- LEVEL SELECT VIEW --- */}
      {view === 'level-select' && (
        <div className="pt-24 min-h-screen p-4 md:p-12 overflow-hidden flex flex-col">
          <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col">
            <button 
              onClick={() => setView('hub')}
              className="flex items-center gap-2 font-display font-black uppercase tracking-widest text-sm mb-8 hover:text-[var(--color-primary)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Hub
            </button>
            
            <div className="bg-white brutal-border brutal-shadow p-12 relative flex-1 flex flex-col overflow-hidden">
              {/* Map Background Pattern */}
              <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, black 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
              
              <div className="relative z-10 text-center mb-12">
                <div className="inline-block p-6 brutal-border bg-black text-white mb-6 transform rotate-[-2deg]">
                  {COURSES.find(c => c.id === activeCourse)?.icon}
                </div>
                <h2 className="font-display text-6xl md:text-8xl font-black uppercase mb-4 tracking-tighter">{COURSES.find(c => c.id === activeCourse)?.title}</h2>
                <div className="flex items-center justify-center gap-4">
                  <div className="h-px w-12 bg-black"></div>
                  <p className="font-bold text-xl opacity-60 uppercase tracking-tight">System Path Map</p>
                  <div className="h-px w-12 bg-black"></div>
                </div>
              </div>

              {/* Horizontal Scroll Container */}
              <div className="relative flex-1 overflow-x-auto overflow-y-hidden custom-scrollbar pb-12">
                <div className="relative flex items-center gap-16 py-12 min-w-max px-24 h-full">
                  {/* SVG Path Connector - Horizontal - MORE PROMINENT */}
                  <svg className="absolute top-1/2 left-0 w-full h-64 -translate-y-1/2 pointer-events-none z-0">
                    <defs>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    <path 
                      d={`M 100 120 ${COURSES.find(c => c.id === activeCourse)?.levels.map((_, i) => `L ${250 + i * 500} ${120 + (i % 2 === 0 ? 60 : -60)}`).join(' ')}`}
                      fill="none" 
                      stroke="black" 
                      strokeWidth="16" 
                      strokeLinecap="square"
                    />
                    <path 
                      d={`M 100 120 ${COURSES.find(c => c.id === activeCourse)?.levels.map((_, i) => `L ${250 + i * 500} ${120 + (i % 2 === 0 ? 60 : -60)}`).join(' ')}`}
                      fill="none" 
                      stroke="var(--color-primary)" 
                      strokeWidth="4" 
                      strokeDasharray="40 20"
                      className="animate-[dash_2s_linear_infinite]"
                      style={{ filter: 'url(#glow)' }}
                    />
                  </svg>

                  {/* Decorative Elements */}
                  <div className="absolute top-10 left-1/4 w-32 h-32 brutal-border opacity-10 rotate-12 pointer-events-none"></div>
                  <div className="absolute bottom-10 right-1/4 w-48 h-48 brutal-border opacity-10 -rotate-6 pointer-events-none"></div>
                  <div className="absolute top-1/2 left-1/2 w-64 h-64 brutal-border opacity-5 rounded-full pointer-events-none"></div>

                  {COURSES.find(c => c.id === activeCourse)?.levels.map((level, idx) => {
                    const unlocked = isLevelUnlocked(activeCourse!, level.id);
                    const completed = completedLevels.includes(`${activeCourse}-${level.id}`);
                    
                    return (
                      <motion.div
                        key={level.id}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1, type: 'spring', stiffness: 100 }}
                        className={`relative z-10 w-96 flex-shrink-0 ${idx % 2 === 0 ? 'mt-16' : 'mb-16'}`}
                      >
                        <button
                          disabled={!unlocked}
                          onClick={() => handleStartLevel(level.id)}
                          className={`w-full text-left p-10 brutal-border transition-all group relative ${
                            completed 
                              ? 'bg-[var(--color-primary)] hover:translate-y-[-8px] hover:brutal-shadow-lg' 
                              : unlocked 
                                ? 'bg-white hover:translate-y-[-8px] hover:brutal-shadow-lg border-4 border-black' 
                                : 'bg-gray-200 opacity-50 grayscale cursor-not-allowed'
                          }`}
                        >
                          {/* Level Number Badge */}
                          <div className="absolute -top-6 -left-6 w-16 h-16 brutal-border bg-black text-white flex items-center justify-center font-display font-black text-3xl transform rotate-[-5deg] group-hover:rotate-0 transition-transform">
                            {idx + 1}
                          </div>

                          <div className="flex justify-end mb-6">
                            {completed ? (
                              <div className="bg-black text-white p-3 brutal-border">
                                <CheckCircle2 className="w-8 h-8" />
                              </div>
                            ) : !unlocked ? (
                              <div className="bg-gray-300 p-3 brutal-border">
                                <Lock className="w-8 h-8" />
                              </div>
                            ) : (
                              <div className="bg-black text-white p-3 brutal-border group-hover:bg-[var(--color-primary)] group-hover:text-black transition-colors">
                                <Play className="w-8 h-8" />
                              </div>
                            )}
                          </div>
                          
                          <h3 className="font-display text-3xl font-black uppercase mb-3 leading-none group-hover:tracking-tighter transition-all">
                            {level.title}
                          </h3>
                          <p className="font-bold opacity-60 uppercase text-sm mb-6 leading-tight h-10 line-clamp-2">
                            {level.description}
                          </p>
                          
                          <div className="flex items-center justify-between border-t-2 border-black pt-6">
                            <div className="flex items-center gap-2 font-display font-black text-xs uppercase bg-black text-white px-3 py-1">
                              <Star className="w-3 h-3 fill-[var(--color-primary)] text-[var(--color-primary)]" />
                              {level.xpReward} XP
                            </div>
                            {unlocked && !completed && (
                              <div className="font-display font-black text-[10px] uppercase text-red-600 animate-pulse">
                                Mission Active
                              </div>
                            )}
                          </div>

                          {unlocked && !completed && (
                            <div className="absolute -top-4 -right-4 bg-red-500 text-white px-4 py-1 brutal-border font-display font-black text-xs uppercase animate-bounce shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                              NEW
                            </div>
                          )}
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
              
              {/* Scroll Indicator */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 font-display font-black text-xs uppercase opacity-30">
                <ArrowLeft className="w-4 h-4 animate-pulse" />
                Scroll to Explore Path
                <ArrowRight className="w-4 h-4 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- GAME VIEW --- */}
      {view === 'game' && (
        <div className="pt-24 min-h-screen p-4 md:p-12 flex flex-col items-center">
          <div className="w-full max-w-4xl flex items-center justify-between mb-12">
            <button 
              onClick={() => setView('level-select')}
              className="p-4 brutal-border bg-white hover:bg-black hover:text-white transition-colors flex items-center gap-2 font-display font-black uppercase"
            >
              <ArrowLeft className="w-6 h-6" /> Abort
            </button>
            <div className="font-display font-black text-2xl uppercase tracking-tighter bg-black text-white px-6 py-2 brutal-border">
              {COURSES.find(c => c.id === activeCourse)?.title} // {COURSES.find(c => c.id === activeCourse)?.levels.find(l => l.id === activeLevel)?.title}
            </div>
          </div>

          {activeCourse && activeLevel && (
            <LevelRunner 
              level={COURSES.find(c => c.id === activeCourse)!.levels.find(l => l.id === activeLevel)!}
              onComplete={handleLevelComplete}
            />
          )}
        </div>
      )}

      {/* --- SUMMARY VIEW --- */}
      {view === 'summary' && (
        <div className="pt-24 min-h-screen p-4 md:p-12 flex items-center justify-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-12 brutal-border brutal-shadow max-w-xl w-full text-center"
          >
            <div className="w-24 h-24 bg-[var(--color-primary)] brutal-border mx-auto mb-8 flex items-center justify-center">
              <Star className="w-12 h-12 text-black" />
            </div>
            <h2 className="font-display text-5xl font-black uppercase mb-2">Level Complete!</h2>
            <p className="font-bold uppercase opacity-60 mb-8">You have successfully executed the mission.</p>
            
            <div className="bg-black text-white p-6 brutal-border mb-8">
              <div className="text-xs uppercase opacity-50 mb-1">XP Earned</div>
              <div className="text-4xl font-display font-black text-[var(--color-primary)]">
                +{COURSES.find(c => c.id === activeCourse)?.levels.find(l => l.id === activeLevel)?.xpReward} XP
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button 
                onClick={() => {
                  const nextLevelId = activeLevel! + 1;
                  const course = COURSES.find(c => c.id === activeCourse);
                  if (course && course.levels.find(l => l.id === nextLevelId)) {
                    handleStartLevel(nextLevelId);
                  } else {
                    setView('hub');
                  }
                }}
                className="w-full py-4 bg-black text-white font-display font-black uppercase brutal-border hover:bg-[var(--color-primary)] hover:text-black transition-colors"
              >
                {COURSES.find(c => c.id === activeCourse)?.levels.find(l => l.id === activeLevel! + 1) ? 'Next Level' : 'Return to Hub'}
              </button>
              <button 
                onClick={() => setView('level-select')}
                className="w-full py-4 bg-white text-black font-display font-black uppercase brutal-border hover:bg-gray-100 transition-colors"
              >
                Level Map
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Marquee Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-black py-2 overflow-hidden flex whitespace-nowrap z-40 border-t-4 border-black">
        <div className="animate-marquee flex gap-8 items-center font-display font-black text-sm uppercase tracking-widest text-white">
          {logs.map((log, i) => (
            <React.Fragment key={i}>
              <span>{log}</span>
              <Star className="w-4 h-4 fill-[var(--color-primary)] text-[var(--color-primary)]" />
            </React.Fragment>
          ))}
          {/* Repeat for continuous effect */}
          {logs.map((log, i) => (
            <React.Fragment key={`repeat-${i}`}>
              <span>{log}</span>
              <Star className="w-4 h-4 fill-[var(--color-primary)] text-[var(--color-primary)]" />
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
