import React, { useState, useEffect, useRef } from 'react';
import { Search, Plus, Send, ArrowRight } from 'lucide-react';

// ============================================================================
// THE MEGA BRAIN: COMPREHENSIVE LOCAL KNOWLEDGE & PERSONALITY SYSTEM
// ============================================================================
const ECHO_BRAIN = {
  // Direct Intent Matched Phrases
  greetings: {
    keywords: ['hello', 'hi', 'hey', 'yo', 'sup', 'greetings', 'start'],
    responses: [
      "Hey there! Ready to jump into something great today? What's on your mind?",
      "Yo! Good to see you. Let's solve some problems. What are we hacking on?",
      "Hey! Always up for a good brainstorming session. What are we figuring out?"
    ]
  },
  
  // Core Domain Knowledge Banks
  knowledge: {
    coding: {
      keywords: ['coding', 'code', 'programming', 'software', 'develop', 'bug', 'react', 'javascript'],
      text: "Alright, let's talk code. True software craft isn't just about smashing keys; it's about architecture and system design. Let's break down the optimal approach:\n\n1. **Decouple and Abstract**: Keep your components tiny, atomic, and hyper-focused. If a function is doing two things, it's doing one thing too many.\n\n2. **State Hygiene**: Don't pollute your reactive states. Derive values on the fly whenever possible instead of caching extra variables.\n\n3. **Defensive Debugging**: Test small isolated pure functions before building complex asynchronous side-effects.\n\nWhat specific codebase roadblock are we tearing down right now?"
    },
    design: {
      keywords: ['design', 'ui', 'ux', 'ux/ui', 'styling', 'minimalist', 'clean', 'css', 'tailwind'],
      text: "Great design makes complex logic look completely effortless. It's the silent ambassador of your product. Here is how we engineer ultra-premium visual hierarchy:\n\n1. **Intelligent Spacing**: Micro-margins create tension; spacious paddings breathe luxury. Lean into whitespace to direct user attention seamlessly.\n\n2. **Color Restraint**: Pick a dominant tone, a supporting dark structure, and use an intense brand accent (like our Electric Blue) *exclusively* for actionable intent or crucial focus points.\n\n3. **Typography Scaling**: Strict type-scale ratios create predictable rhythm. Ensure readability dictates layout, never the other way around.\n\nWhat interface are we refining?"
    },
    ideas: {
      keywords: ['ideas', 'idea', 'startup', 'project', 'build', 'creative', 'spark', 'inspiration'],
      text: "Looking for that spark? The best products don't try to reinvent the wheel—they just fix a highly specific, agonizing daily friction point. Let's kickstart a blueprint:\n\n1. **Isolate the Micro-Pain**: Look at your last 24 hours. What took 3 extra steps that could be compressed into a single interaction?\n\n2. **Build a Razor-Thin MVP**: Strip away authentication, analytics, settings, and fluff. Build just the pure, raw functional core first.\n\n3. **Deploy Instantly**: Put it out in front of human eyes within 48 hours. Let user friction sculpt your roadmap instead of guessing in a vacuum.\n\nLet's brainstorm—what space or industry are you looking to disrupt?"
    }
  },

  // Fallback Catch-All
  default: [
    "Ooh, that's an interesting angle. Give me a little more context to chew on and we'll crack it wide open together.",
    "Interesting problem space. Dive one layer deeper into that for me so I can give you a clean, strategic breakdown.",
    "I'm tracking with you, but let's sharpen the parameters. Tell me exactly what objective we are trying to hit here."
  ]
};

export default function EchoCompanion() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [isInitialState, setIsInitialState] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll layout handler
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // ============================================================================
  // INTERCEPTION, ROUTING & TYPING STREAM ENGINE
  // ============================================================================
  const processEchoResponse = (userInput) => {
    const cleanInput = userInput.toLowerCase().trim();
    let targetResponse = "";

    // 1. Check for basic greetings first
    const isGreeting = ECHO_BRAIN.greetings.keywords.some(keyword => cleanInput.includes(keyword));
    if (isGreeting) {
      const randomIndex = Math.floor(Math.random() * ECHO_BRAIN.greetings.responses.length);
      targetResponse = ECHO_BRAIN.greetings.responses[randomIndex];
    } else {
      // 2. Scan core semantic knowledge vaults
      let matchedKey = null;
      for (const key in ECHO_BRAIN.knowledge) {
        if (ECHO_BRAIN.knowledge[key].keywords.some(keyword => cleanInput.includes(keyword))) {
          matchedKey = key;
          break;
        }
      }

      if (matchedKey) {
        targetResponse = ECHO_BRAIN.knowledge[matchedKey].text;
      } else {
        // 3. Smart casual fallback routing
        const randomIndex = Math.floor(Math.random() * ECHO_BRAIN.default.length);
        targetResponse = ECHO_BRAIN.default[randomIndex];
      }
    }

    // 4. Character-by-Character Typestream Implementation
    setIsTyping(true);
    let currentIdx = 0;
    let accumulatedText = "";
    
    // Setup placeholder message node inside array state
    const echoMessageId = Date.now() + "-echo";
    setMessages(prev => [...prev, { id: echoMessageId, sender: 'echo', text: '' }]);

    const typingInterval = setInterval(() => {
      if (currentIdx < targetResponse.length) {
        accumulatedText += targetResponse.charAt(currentIdx);
        setMessages(prev => prev.map(msg => 
          msg.id === echoMessageId ? { ...msg, text: accumulatedText } : msg
        ));
        currentIdx++;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 12); // Premium, fast-keystroke cadence simulation
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userPrompt = input;
    setInput('');

    // Trigger visual migration from centered landing to stream layout
    if (isInitialState) {
      setIsInitialState(false);
    }

    // Push User Query into timeline
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: userPrompt }]);

    // Route query through brain logic matrix with a micro-delay for natural pacing
    setTimeout(() => {
      processEchoResponse(userPrompt);
    }, 400);
  };

  // ============================================================================
  // BRAND SVG ASSET: ELECTRIC BLUE EAGLE SKETCH LOGO
  // ============================================================================
  const EagleLogo = ({ className = "w-16 h-16" }) => (
    <svg viewBox="0 0 100 100" className={`${className} text-[#00d2ff] transition-transform duration-300 drop-shadow-[0_0_8px_rgba(0,210,255,0.4)]`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* Sleek Minimalist Eagle Sketch Line Art */}
      <path d="M50 75 C45 70, 35 62, 25 60 C32 58, 42 58, 48 62" />
      <path d="M50 75 C55 70, 65 62, 75 60 C68 58, 58 58, 52 62" />
      <path d="M25 60 C15 55, 8 40, 12 25 C20 38, 38 48, 48 50 C40 42, 35 32, 38 18 C44 32, 48 42, 50 50 C52 42, 56 32, 62 18 C65 32, 60 42, 52 50 C62 48, 80 38, 88 25 C92 40, 85 55, 75 60" />
      <path d="M48 50 C48 46, 52 46, 52 50 C51 55, 53 58, 56 60 C53 60, 51 61, 50 64 C49 61, 47 60, 44 60 C47 58, 49 55, 48 50 Z" fill="currentColor" fillOpacity="0.1" />
    </svg>
  );

  return (
    <div className="w-full h-screen bg-[#05070a] text-gray-100 flex flex-col font-sans selection:bg-[#00d2ff]/30">
      
      {/* TRANSITIONAL TOP BAR HEADER */}
      <header className={`w-full py-4 px-6 border-b border-gray-900 flex items-center justify-between transition-all duration-500 bg-[#05070a]/80 backdrop-blur-md z-50 ${isInitialState ? 'opacity-0 transform -translate-y-4 pointer-events-none' : 'opacity-100 transform translate-y-0'}`}>
        <div className="flex items-center space-x-3">
          <EagleLogo className="w-8 h-8" />
          <div>
            <h1 className="text-sm font-semibold tracking-wide text-white">Echo</h1>
            <div className="flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 bg-[#00d2ff] rounded-full animate-pulse shadow-[0_0_6px_#00d2ff]"></span>
              <p className="text-[10px] uppercase tracking-widest text-gray-500">Your companion</p>
            </div>
          </div>
        </div>
      </header>

      {/* CENTRAL APP MATRIX INTERFACE CONTAINER */}
      <main className="flex-1 overflow-y-auto relative px-4 md:px-0 flex flex-col">
        
        {/* STATE A: LANDING HERO VIEW (DEAD CENTERED SETUP) */}
        {isInitialState ? (
          <div className="flex-1 flex flex-col items-center justify-center -mt-12 max-w-2xl mx-auto w-full transition-all duration-500">
            <div className="mb-6 transform hover:scale-105 transition-transform duration-300">
              <EagleLogo className="w-24 h-24" />
            </div>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white mb-8 text-center">
              Let's jump in, <span className="font-medium bg-gradient-to-r from-[#00d2ff] to-blue-500 bg-clip-text text-transparent">HARSHVARDHAN</span>
            </h2>
            
            {/* Centered Massive Search Field Context */}
            <form onSubmit={handleSend} className="w-full relative group">
              <div className="absolute -inset-0.5 bg-[#00d2ff] rounded-2xl opacity-20 group-focus-within:opacity-40 blur-md transition duration-300"></div>
              <div className="relative bg-[#0b0f17] border border-gray-800 rounded-2xl flex items-center p-3 pl-4 shadow-2xl">
                <Plus className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-300 mr-3" />
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Echo (Try typing 'coding', 'design', or 'ideas')..."
                  className="flex-1 bg-transparent border-none text-white placeholder-gray-500 focus:outline-none text-base"
                />
                <button type="submit" className="p-2 rounded-xl bg-gray-900 hover:bg-[#00d2ff]/10 text-gray-400 hover:text-[#00d2ff] transition-all ml-2">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* STATE B: ACTIVE SYSTEM MESSAGES CHAT LOG LANE */
          <div className="flex-1 max-w-3xl mx-auto w-full py-8 space-y-8 pb-32">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex w-full items-start space-x-4 transition-all duration-500 transform translate-y-0 opacity-100 ${
                  msg.sender === 'user' ? 'justify-end space-x-reverse' : 'justify-start'
                }`}
              >
                {/* Left Side Icon Asset Configuration for Echo responses */}
                {msg.sender === 'echo' && (
                  <div className="w-8 h-8 rounded-lg bg-[#0b0f17] border border-gray-800 flex items-center justify-center flex-shrink-0 shadow-md">
                    <EagleLogo className="w-5 h-5" />
                  </div>
                )}

                {/* Styled Container Blocks */}
                <div
                  className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-sm leading-relaxed shadow-sm transition-all duration-300 ${
                    msg.sender === 'user'
                      ? 'bg-[#0b0f17] text-white border border-gray-800 rounded-tr-sm font-light'
                      : 'bg-[#080d14]/40 text-gray-200 border border-blue-950/20 rounded-tl-sm whitespace-pre-wrap'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            
            {/* Visual marker element tracking automated anchors */}
            <div ref={messagesEndRef} />
          </div>
        )}
      </main>

      {/* FIXED BOT-ANCHORED INPUT FORM SYSTEM (HIDDEN DURING INITIAL STATE HERO FRAME) */}
      <footer className={`w-full max-w-3xl mx-auto px-4 pb-6 absolute bottom-0 left-0 right-0 z-40 transition-all duration-500 ${isInitialState ? 'opacity-0 pointer-events-none transform translate-y-8' : 'opacity-100 transform translate-y-0'}`}>
        <form onSubmit={handleSend} className="w-full relative group">
          <div className="absolute -inset-0.5 bg-[#00d2ff] rounded-xl opacity-10 group-focus-within:opacity-25 blur-sm transition duration-300"></div>
          <div className="relative bg-[#0b0f17]/90 backdrop-blur-md border border-gray-800 rounded-xl flex items-center p-2.5 pl-4 shadow-xl">
            <Plus className="w-5 h-5 text-gray-500 hover:text-gray-300 cursor-pointer transition-colors mr-3" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isTyping}
              placeholder={isTyping ? "Echo is typing..." : "Message Echo..."}
              className="flex-1 bg-transparent border-none text-white placeholder-gray-500 focus:outline-none text-sm disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2 rounded-lg bg-gray-900 text-gray-500 hover:text-[#00d2ff] disabled:opacity-30 disabled:hover:text-gray-500 transition-all ml-2"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </footer>

    </div>
  );
}
