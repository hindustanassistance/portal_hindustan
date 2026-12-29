import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bot,
  Calculator,
  FileCheck2,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';

const QUICK_PROMPTS = [
  { label: 'Calculate Towing Cost', query: 'towing cost calculator', icon: Calculator },
  { label: 'RSA Plans & Pricing', query: 'rsa plans price', icon: ShieldCheck },
  { label: 'Nearby Service Network', query: 'service network', icon: MapPin },
  { label: 'File / Track Claim', query: 'claims process', icon: FileCheck2 },
];

const INITIAL_MESSAGES = [
  {
    id: 'welcome',
    sender: 'bot',
    text: 'Namaste! Welcome to Hindustan Assistance 24×7 Roadside Support. Main aapki towing estimate, RSA plans, nearby service hubs, ya emergency assistance me kaise help kar sakta hoon?',
    time: 'Just now',
    actions: [
      { label: 'Open RSA Calculator', to: '/rsa-calculator' },
      { label: 'Explore RSA Plans', to: '/plans' },
    ],
  },
];

function getNowTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function buildBotReply(rawText) {
  const q = String(rawText || '').toLowerCase();

  if (q.includes('cost') || q.includes('price') || q.includes('calculat') || q.includes('tow') || q.includes('rate')) {
    return {
      text: 'Aap hamare RSA Calculator par Pickup aur Drop location daal kar instant 3-leg distance, Top 3 nearby partners, aur 18% GST ke saath exact approx cost dekh sakte hain.',
      actions: [
        { label: 'Open RSA Calculator', to: '/rsa-calculator' },
        { label: 'Call 9512245678', href: 'tel:9512245678' },
      ],
    };
  }

  if (q.includes('plan') || q.includes('member') || q.includes('subscription') || q.includes('package')) {
    return {
      text: 'Hamare paas 2-Wheeler, 4-Wheeler aur EV ke liye Annual & Multi-Year RSA Plans available hain. Aap Plans page par brand ke hisaab se coverage aur General Conditions dekh sakte hain.',
      actions: [
        { label: 'View All Plans', to: '/plans' },
        { label: 'Compare & Buy', to: '/plans' },
      ],
    };
  }

  if (q.includes('network') || q.includes('near') || q.includes('city') || q.includes('hub') || q.includes('partner')) {
    return {
      text: 'Hindustan Assistance ka Pan-India service network highways aur major cities me 24×7 active hai. Aap apni city ya state ke hisaab se nearby hub check kar sakte hain.',
      actions: [
        { label: 'View Service Network', to: '/service-network' },
        { label: 'Find Nearest Towing', to: '/rsa-calculator' },
      ],
    };
  }

  if (q.includes('claim') || q.includes('reimburs') || q.includes('refund')) {
    return {
      text: 'Claim file ya track karne ke liye aap hamare Claims page par ja sakte hain ya 24×7 toll-free helpline 1800 212 1833 par call kar sakte hain.',
      actions: [
        { label: 'Go to Claims Page', to: '/claims' },
        { label: 'Call 1800 212 1833', href: 'tel:18002121833' },
      ],
    };
  }

  if (q.includes('join') || q.includes('vendor') || q.includes('provider') || q.includes('garage')) {
    return {
      text: 'Agar aap apne towing fleet ya garage ko Hindustan Assistance ke saath partner banana chahte hain, to Join Network form submit karein.',
      actions: [{ label: 'Join Partner Network', to: '/join-network' }],
    };
  }

  if (q.includes('call') || q.includes('phone') || q.includes('number') || q.includes('contact') || q.includes('help')) {
    return {
      text: 'Emergency Roadside Assistance ke liye 24×7 call karein: Toll-Free 1800 212 1833 ya Dispatch Helpline 9512245678.',
      actions: [
        { label: 'Call 1800 212 1833', href: 'tel:18002121833' },
        { label: 'Call 9512245678', href: 'tel:9512245678' },
        { label: 'Contact Us', to: '/contact' },
      ],
    };
  }

  return {
    text: 'Dhanyavaad! Aap niche diye options me se choose kar sakte hain ya apna sawal (towing cost, RSA plans, claims, nearby partner, emergency number) likh sakte hain.',
    actions: [
      { label: 'RSA Cost Calculator', to: '/rsa-calculator' },
      { label: 'View Plans', to: '/plans' },
      { label: 'Call 1800 212 1833', href: 'tel:18002121833' },
    ],
  };
}

export default function ChatbotWidget() {
  const navigate = useNavigate();
  const [open, setOpen] = React.useState(false);
  const [input, setInput] = React.useState('');
  const [typing, setTyping] = React.useState(false);
  const [messages, setMessages] = React.useState(INITIAL_MESSAGES);
  const scrollRef = React.useRef(null);

  React.useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const sendMessage = (textToSend) => {
    const trimmed = String(textToSend ?? input).trim();
    if (!trimmed || typing) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: getNowTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = buildBotReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: reply.text,
          actions: reply.actions || [],
          time: getNowTime(),
        },
      ]);
      setTyping(false);
    }, 450);
  };

  const handleReset = () => {
    setMessages(INITIAL_MESSAGES);
    setInput('');
    setTyping(false);
  };

  return (
    <>
      <style>{`
        .hra-chat-launcher {
          position: fixed;
          right: 20px;
          bottom: 84px;
          z-index: 9990;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: linear-gradient(135deg, #044b90 0%, #0f172a 100%);
          color: #ffffff;
          font-weight: 700;
          font-size: 13px;
          box-shadow: 0 12px 28px rgba(4, 75, 144, 0.35);
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hra-chat-launcher:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 34px rgba(4, 75, 144, 0.45);
        }
        .hra-chat-badge-dot {
          width: 9px;
          height: 9px;
          border-radius: 9999px;
          background-color: #22c55e;
          box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.28);
        }
        .hra-chat-window {
          position: fixed;
          right: 20px;
          bottom: 84px;
          z-index: 9995;
          width: 375px;
          max-width: calc(100vw - 24px);
          height: 520px;
          max-height: calc(100vh - 110px);
          background-color: #ffffff;
          border-radius: 20px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 24px 54px rgba(15, 23, 42, 0.24);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: hraChatPop 0.22s ease-out;
        }
        @keyframes hraChatPop {
          from { opacity: 0; transform: translateY(12px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .hra-chat-header {
          background: linear-gradient(135deg, #044b90 0%, #0f172a 100%);
          color: #ffffff;
          padding: 14px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .hra-chat-body {
          flex: 1;
          overflow-y: auto;
          padding: 14px;
          background-color: #f8fafc;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .hra-chat-bubble-bot {
          background-color: #ffffff;
          color: #1e293b;
          border: 1px solid #e2e8f0;
          border-radius: 14px 14px 14px 4px;
          padding: 10px 13px;
          font-size: 13px;
          line-height: 1.5;
          box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
        }
        .hra-chat-bubble-user {
          background: linear-gradient(135deg, #044b90 0%, #1d4ed8 100%);
          color: #ffffff;
          border-radius: 14px 14px 4px 14px;
          padding: 10px 13px;
          font-size: 13px;
          line-height: 1.5;
          box-shadow: 0 4px 10px rgba(4, 75, 144, 0.22);
        }
        .hra-chat-quick-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          font-weight: 600;
          color: #044b90;
          background-color: #eff6ff;
          border: 1px solid #bfdbfe;
          border-radius: 9999px;
          padding: 5px 10px;
          cursor: pointer;
          transition: background-color 0.15s ease, color 0.15s ease;
        }
        .hra-chat-quick-chip:hover {
          background-color: #044b90;
          color: #ffffff;
          border-color: #044b90;
        }
        .hra-chat-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          font-weight: 700;
          padding: 5px 10px;
          border-radius: 8px;
          background-color: #f1f5f9;
          color: #044b90;
          border: 1px solid #cbd5e1;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.15s ease;
        }
        .hra-chat-action-btn:hover {
          background-color: #044b90;
          color: #ffffff;
          border-color: #044b90;
        }
        @media (max-width: 640px) {
          .hra-chat-launcher {
            right: 14px;
            bottom: 76px;
            padding: 11px 14px;
          }
          .hra-chat-window {
            right: 12px;
            bottom: 76px;
          }
        }
      `}</style>

      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="hra-chat-launcher"
          aria-label="Open HRA Assistant Chatbot"
        >
          <span className="hra-chat-badge-dot" />
          <MessageSquare className="w-4 h-4" />
          <span>HRA Assistant</span>
        </button>
      )}

      {open && (
        <div className="hra-chat-window" role="dialog" aria-label="Hindustan Assistance Chatbot">
          {/* Header */}
          <div className="hra-chat-header">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255,255,255,0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-sm flex items-center gap-1.5 truncate">
                  <span>HRA Assistant</span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                </div>
                <div className="text-xs flex items-center gap-1.5" style={{ color: '#cbd5e1', fontSize: '11px' }}>
                  <span className="hra-chat-badge-dot" style={{ width: '7px', height: '7px' }} />
                  <span>Online · 24×7 RSA Helpdesk</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                title="Reset chat"
                style={{
                  padding: '6px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  color: '#ffffff',
                }}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Close chat"
                style={{
                  padding: '6px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  color: '#ffffff',
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="hra-chat-body">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isUser ? 'flex-end' : 'flex-start',
                    gap: '4px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-end',
                      gap: '7px',
                      maxWidth: '88%',
                      flexDirection: isUser ? 'row-reverse' : 'row',
                    }}
                  >
                    <div
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '9999px',
                        backgroundColor: isUser ? '#e2e8f0' : '#044b90',
                        color: isUser ? '#334155' : '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                    </div>
                    <div className={isUser ? 'hra-chat-bubble-user' : 'hra-chat-bubble-bot'}>
                      <div>{msg.text}</div>
                      {Array.isArray(msg.actions) && msg.actions.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {msg.actions.map((act, idx) =>
                            act.href ? (
                              <a key={idx} href={act.href} className="hra-chat-action-btn">
                                <Phone className="w-3 h-3" />
                                <span>{act.label}</span>
                              </a>
                            ) : (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => {
                                  navigate(act.to);
                                  setOpen(false);
                                }}
                                className="hra-chat-action-btn"
                              >
                                <span>{act.label}</span>
                              </button>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  <span style={{ fontSize: '10px', color: '#94a3b8', padding: '0 34px' }}>{msg.time}</span>
                </div>
              );
            })}

            {typing && (
              <div className="flex items-center gap-2 text-xs text-gray-500 pl-2">
                <Bot className="w-4 h-4 text-primary animate-pulse" />
                <span>Typing...</span>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div
            style={{
              padding: '8px 12px',
              backgroundColor: '#ffffff',
              borderTop: '1px solid #e2e8f0',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px',
            }}
          >
            {QUICK_PROMPTS.map((item) => {
              const IconComp = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => sendMessage(item.query)}
                  className="hra-chat-quick-chip"
                >
                  <IconComp className="w-3 h-3" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            style={{
              padding: '10px 12px',
              backgroundColor: '#ffffff',
              borderTop: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about towing, plans, claims..."
              style={{
                flex: 1,
                height: '38px',
                padding: '0 12px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                fontSize: '13px',
                color: '#0f172a',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #044b90 0%, #e61e26 100%)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: !input.trim() || typing ? 0.5 : 1,
                cursor: 'pointer',
              }}
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
