import React, { useState, useRef, useEffect } from 'react';

const funnyBotImg = 'https://img.icons8.com/emoji/96/robot-emoji.png'; // Placeholder, can be replaced with a custom funny image

const defaultFAQs = [
  { q: 'How can I place an order?', a: 'Just browse products, add to cart, and checkout! OIAO will help you at every step.' },
  { q: 'How do I cancel my order?', a: 'Type "cancel order" and OIAO will guide you through the process.' },
  { q: 'How fast is delivery?', a: 'We deliver in 8-15 minutes! Super fast, super fresh.' },
  { q: 'Can I get help?', a: 'Of course! Just type your question and OIAO will assist you.' }
];


export const OIAOChatBot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I am OIAO 🤖. How may I assist you today?' }
  ]);
  const [input, setInput] = useState('');
  const [user, setUser] = useState<{ name?: string; phone?: string; email?: string }>({});
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Save chat to localStorage on every message/user update
  useEffect(() => {
    const chatHistory = JSON.parse(localStorage.getItem('oiao_chats') || '[]');
    if (user.name || user.phone || user.email || messages.length > 1) {
      chatHistory.push({
        timestamp: new Date().toISOString(),
        user,
        messages,
      });
      localStorage.setItem('oiao_chats', JSON.stringify(chatHistory));
    }
  }, [messages, user]);

  useEffect(() => {
    if (open) chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((msgs) => [...msgs, { from: 'user', text: input }]);
    setTimeout(() => handleBotReply(input), 600);
    setInput('');
  };

  const handleBotReply = (msg: string) => {
    const lower = msg.toLowerCase();
    if (!user.name) {
      setUser((u) => ({ ...u, name: msg }));
      setMessages((msgs) => [...msgs, { from: 'bot', text: `Nice to meet you, ${msg}! Can I have your phone number?` }]);
      return;
    }
    if (!user.phone && /\d{10}/.test(lower)) {
      setUser((u) => ({ ...u, phone: lower }));
      setMessages((msgs) => [...msgs, { from: 'bot', text: `Thanks! What's your email?` }]);
      return;
    }
    if (!user.email && /@/.test(lower)) {
      setUser((u) => ({ ...u, email: lower }));
      setMessages((msgs) => [...msgs, { from: 'bot', text: `All set, ${user.name}! How can I help you today? (order, cancel, help, etc.)` }]);
      return;
    }
    if (lower.includes('order')) {
      setMessages((msgs) => [...msgs, { from: 'bot', text: `To place an order, just add products to your cart and checkout! Need help with something specific?` }]);
      return;
    }
    if (lower.includes('cancel')) {
      setMessages((msgs) => [...msgs, { from: 'bot', text: `To cancel an order, go to your orders page or type your order ID here and I'll help!` }]);
      return;
    }
    if (lower.includes('help')) {
      setMessages((msgs) => [...msgs, { from: 'bot', text: `I'm here to help! You can ask about orders, delivery, or anything else.` }]);
      return;
    }
    for (const faq of defaultFAQs) {
      if (lower.includes(faq.q.toLowerCase().split(' ')[0])) {
        setMessages((msgs) => [...msgs, { from: 'bot', text: faq.a }]);
        return;
      }
    }
    setMessages((msgs) => [...msgs, { from: 'bot', text: `Sorry, I didn't get that. Try asking about order, cancel, help, or type your question!` }]);
  };

  return (
    <>
      {/* Floating Chatbot Button */}
      <button
        className="fixed bottom-8 left-8 z-50 bg-gradient-to-r from-amber-500 to-orange-500 p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open OIAO Chatbot"
      >
        <img src={funnyBotImg} alt="OIAO Bot" className="w-10 h-10" />
      </button>
      {/* Chatbot Window */}
      {open && (
        <div className="fixed bottom-24 left-8 z-50 w-80 max-w-xs bg-white dark:bg-slate-900/90 rounded-2xl shadow-2xl border border-amber-100 dark:border-slate-700 flex flex-col animate-fade-in-up">
          <div className="flex items-center gap-2 p-4 border-b border-amber-100 dark:border-slate-700 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-slate-800 dark:to-slate-900 rounded-t-2xl">
            <img src={funnyBotImg} alt="OIAO Bot" className="w-8 h-8" />
            <span className="font-bold text-lg text-amber-700 dark:text-amber-300">OIAO</span>
            <span className="ml-auto text-xs text-gray-400">How may I assist you?</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2" style={{ maxHeight: 320 }}>
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'bot' ? 'justify-start' : 'justify-end'}`}>
                {m.from === 'bot' && <img src={funnyBotImg} alt="OIAO" className="w-6 h-6 mr-2" />}
                <div className={`px-3 py-2 rounded-xl max-w-[70%] text-sm ${m.from === 'bot' ? 'bg-amber-100 dark:bg-slate-800 text-gray-900 dark:text-amber-200' : 'bg-amber-500 text-white'}`}>{m.text}</div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <div className="p-3 border-t border-amber-100 dark:border-slate-700 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-slate-800 dark:to-slate-900 rounded-b-2xl">
            <form
              onSubmit={e => { e.preventDefault(); handleSend(); }}
              className="flex gap-2"
            >
              <input
                className="flex-1 rounded-lg border border-amber-200 dark:border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white dark:bg-slate-900 text-gray-900 dark:text-amber-200"
                placeholder="Type your message..."
                value={input}
                onChange={e => setInput(e.target.value)}
                autoFocus
              />
              <button type="submit" className="bg-amber-500 hover:bg-orange-500 text-white px-4 py-2 rounded-lg font-bold transition-all">Send</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
