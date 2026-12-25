import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiSend, FiCpu } from 'react-icons/fi';
import { generateChatResponse } from '../services/ai';
import useSoundEffects from '../hooks/useSoundEffects';
import NexaRobot3D from './NexaRobot3D';

const Chatbot = () => {
  const { playClick, playHover } = useSoundEffects();
  const [isOpen, setIsOpen] = useState(false);
  const [isBtnHovered, setIsBtnHovered] = useState(false);
  const [spinKey, setSpinKey] = useState(0);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm **SPIDEY AI**, Sayantan's dedicated Portfolio Intelligence Assistant. Ask me anything about his projects, architecture, tech stack, certifications, or experience!", isAi: true }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const quickPrompts = [
    "🚀 Flagship Projects",
    "⚡ Skills & Stack",
    "🏆 Certifications & Exp",
    "📬 Contact Details"
  ];

  const handleQuickPrompt = (promptText) => {
    sendMessage(promptText);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    const openHandler = () => setIsOpen(true);
    window.addEventListener('open-nexa-chat', openHandler);
    return () => window.removeEventListener('open-nexa-chat', openHandler);
  }, []);

  const sendMessage = async (textToSend) => {
    if (!textToSend.trim() || isTyping) return;

    playClick();
    const userMsg = textToSend.trim();
    setInput('');
    setMessages(prev => [...prev, { text: userMsg, isAi: false }]);
    setIsTyping(true);

    const aiResponse = await generateChatResponse([...messages, { text: userMsg, isAi: false }]);
    
    setIsTyping(false);
    setMessages(prev => [...prev, { text: aiResponse, isAi: true }]);
  };

  const handleSend = (e) => {
    e?.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ 
          scale: 1,
          y: [0, -6, 0] // Gentle floating animation
        }}
        transition={{ 
          scale: { delay: 2, type: 'spring' },
          y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
        }}
        onMouseEnter={() => {
          setIsBtnHovered(true);
          playHover();
        }}
        onMouseLeave={() => setIsBtnHovered(false)}
        onClick={() => {
          playClick();
          setSpinKey((k) => k + 1);
          setIsOpen(prev => !prev);
        }}
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 w-14 h-14 sm:w-[64px] sm:h-[64px] flex items-center justify-center z-[100] overflow-visible group cursor-pointer hover:scale-105 active:scale-95 transition-transform bg-transparent border-0"
        style={{ padding: 0, filter: 'drop-shadow(0 8px 18px rgba(15, 23, 42, 0.22))' }}
        aria-label="Toggle SPIDEY AI Assistant"
      >
        {/* 3D Spidey AI Robot floating directly without outer circle box */}
        <div className="relative w-full h-full flex items-center justify-center">
          <NexaRobot3D isHovered={isBtnHovered} triggerSpinKey={spinKey} />
        </div>

        {/* Hover label pill */}
        <span
          className="hidden sm:inline-flex items-center gap-1.5 absolute right-full mr-2.5 px-3.5 py-1 rounded-full text-[15px] tracking-[0.06em] bg-white text-[#090B10] border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap"
          style={{ fontFamily: "'Bangers', 'Anton', cursive" }}
        >
          <span className="w-2 h-2 rounded-full bg-[#DC2626] animate-pulse" />
          <span>
            <span className="text-[#DC2626]">SPIDEY</span>{' '}
            <span className="text-[#1D4ED8]">AI</span>
          </span>
        </span>

        {/* Unread badge */}
        {!isOpen && messages.length === 1 && (
          <span className="absolute top-1 right-1 flex h-3 w-3 z-20">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-white dark:border-slate-900"></span>
          </span>
        )}
      </motion.button>

      {/* Chat Window & Mobile Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Click-outside Backdrop on mobile */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[140] bg-black/30 backdrop-blur-[2px] sm:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-20 sm:bottom-24 right-3 sm:right-6 w-[360px] max-w-[calc(100vw-1.5rem)] h-[520px] max-h-[80vh] rounded-3xl flex flex-col z-[150] overflow-hidden bg-white border-2 border-[#090B10] shadow-[7px_7px_0px_#090B10]"
            >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b-[1.5px] border-[#090B10]/15 bg-white">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#DC2626] border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] flex items-center justify-center text-white">
                  <FiCpu className="w-4 h-4 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4
                      className="text-[22px] leading-none tracking-[0.06em]"
                      style={{ fontFamily: "'Bangers', 'Anton', cursive" }}
                    >
                      <span className="text-[#DC2626]">SPIDEY</span>{' '}
                      <span className="text-[#1D4ED8]">AI</span>
                    </h4>
                    <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-blue-50 text-[#1D4ED8] border border-[#090B10]" style={{ fontFamily: "'Kalam', cursive" }}>
                      v2.0
                    </span>
                  </div>
                  <p className="text-[11px] text-[#DC2626] flex items-center gap-1 font-bold" style={{ fontFamily: "'Kalam', cursive" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] animate-pulse" /> Portfolio Scanner Online
                  </p>
                </div>
              </div>
              <button onClick={() => { playClick(); setIsOpen(false); }} className="p-2 rounded-full bg-white border-[1.5px] border-[#090B10] hover:bg-red-50 text-[#090B10] hover:text-[#DC2626] shadow-[2px_2px_0px_#090B10] transition-colors cursor-pointer">
                <FiX className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#FFFFFF]">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.isAi ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.isAi ? 'justify-start' : 'justify-end'}`}
                >
                  <div 
                    className={`max-w-[88%] p-3.5 rounded-2xl text-[13.5px] leading-relaxed border-[1.5px] border-[#090B10] ${
                      msg.isAi 
                        ? 'rounded-tl-none bg-[#F8FAFC] text-[#090B10] shadow-[2px_2px_0px_#1D4ED8]' 
                        : 'rounded-tr-none bg-[#1D4ED8] text-white shadow-[2px_2px_0px_#090B10]'
                    }`}
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    {/* Basic markdown parsing for bold text */}
                    {msg.text.split('**').map((part, index) => 
                      index % 2 === 1 ? <strong key={index} className="font-bold">{part}</strong> : part
                    )}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-[#F8FAFC] rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1.5 border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#DC2626]">
                    <span className="text-xs font-bold text-[#090B10] mr-1" style={{ fontFamily: "'Kalam', cursive" }}>Scanning portfolio</span>
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-[#DC2626] rounded-full" />
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-[#1D4ED8] rounded-full" />
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-[#090B10] rounded-full" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-3 py-1.5 bg-white border-t-[1.5px] border-[#090B10]/15 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickPrompt(p)}
                  disabled={isTyping}
                  className="px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap bg-white border-[1.5px] border-[#090B10]/70 text-[#090B10] hover:border-[#DC2626] hover:text-[#DC2626] transition-all cursor-pointer"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-3 flex gap-2 items-center border-t-[1.5px] border-[#090B10]/15 bg-white">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Spidey AI about Sayantan..."
                className="flex-1 bg-[#F8FAFC] border-[1.5px] border-[#090B10] rounded-xl outline-none text-sm px-3.5 py-2 transition-colors focus:border-[#1D4ED8] text-[#090B10]"
                style={{ fontFamily: "'Kalam', cursive" }}
              />
              <button 
                type="submit" 
                disabled={!input.trim() || isTyping}
                onMouseEnter={playHover}
                className="w-10 h-10 rounded-xl flex flex-shrink-0 items-center justify-center bg-[#DC2626] border-[1.5px] border-[#090B10] text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer hover:bg-[#b91c1c] shadow-[2px_2px_0px_#090B10]"
              >
                <FiSend className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
