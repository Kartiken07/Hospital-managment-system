import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { Send, Bot, User, Sparkles, Stethoscope, Pill, FileText, Calendar, Mic, Paperclip, RotateCcw, Copy, ThumbsUp, ThumbsDown, Zap, Brain, Activity, Heart, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain3D } from '../../components/animations/Brain3D';
import { Card, CardContent } from '../../components/ui/Card';
import { ChatMessage } from '../../types';
import { useAuth } from '../../context/AuthContext';

const quickActions = [
  { icon: Stethoscope, label: 'Symptom Analysis', prompt: 'Analyze symptoms for a patient presenting with chest pain and shortness of breath', color: 'from-blue-500 to-cyan-400', bgColor: 'bg-blue-50 dark:bg-blue-900/10' },
  { icon: Pill, label: 'Drug Interaction', prompt: 'Check for drug interactions between Lisinopril and Aspirin', color: 'from-purple-500 to-pink-400', bgColor: 'bg-purple-50 dark:bg-purple-900/10' },
  { icon: FileText, label: 'Summarize Record', prompt: 'Summarize the medical history of patient ID 1', color: 'from-green-500 to-emerald-400', bgColor: 'bg-green-50 dark:bg-green-900/10' },
  { icon: Calendar, label: 'Schedule Suggestion', prompt: 'Suggest optimal appointment times for a cardiology consultation', color: 'from-orange-500 to-amber-400', bgColor: 'bg-orange-50 dark:bg-orange-900/10' },
];

const suggestions = [
  { icon: Brain, text: 'Explain migraine treatment options', color: 'text-purple-600 dark:text-purple-400' },
  { icon: Activity, text: 'Calculate BMI for patient', color: 'text-blue-600 dark:text-blue-400' },
  { icon: Heart, text: 'Review cardiac risk factors', color: 'text-red-500 dark:text-red-400' },
  { icon: Zap, text: 'Emergency protocol for anaphylaxis', color: 'text-amber-500 dark:text-amber-400' },
];

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
const STORAGE_PREFIX = 'hms_ai_chat_';

function getWelcomeMessage(role: string, label: string): ChatMessage {
  return {
    id: 'welcome',
    content: `## Welcome, ${label}

I'm your AI Healthcare Assistant, tailored to support **${label}** workflows.

### Quick Start
Try one of the quick actions on the right, or type a question below.

*AI recommendations are supplementary and do not replace professional medical judgment.*`,
    sender: 'assistant',
    timestamp: new Date().toISOString(),
  };
}

function loadChats(role: string): ChatMessage[] {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${role}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return [];
}

function saveChats(role: string, messages: ChatMessage[]) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${role}`, JSON.stringify(messages));
  } catch {}
}

function parseMarkdown(text: string): string {
  let html = text;

  html = html.replace(/^### (.*$)/gm, '<h4 class="text-sm font-bold text-gray-800 dark:text-gray-200 mt-4 mb-2">$1</h4>');
  html = html.replace(/^## (.*$)/gm, '<h3 class="text-lg font-bold text-gray-900 dark:text-gray-100 mt-4 mb-3 pb-2 border-b border-gray-200 dark:border-gray-700">$1</h3>');

  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900 dark:text-gray-100">$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');

  html = html.replace(/^> (.*$)/gm, '<blockquote class="pl-4 border-l-4 border-amber-400 bg-amber-50 dark:bg-amber-900/10 py-2 pr-3 my-2 rounded-r-lg text-sm text-gray-700 dark:text-gray-300">$1</blockquote>');

  html = html.replace(/^- (.*$)/gm, '<li class="ml-4 mb-1 list-disc text-gray-700 dark:text-gray-300 text-sm">$1</li>');
  html = html.replace(/^(\d+)\. (.*$)/gm, '<li class="ml-4 mb-1 list-decimal text-gray-700 dark:text-gray-300 text-sm">$2</li>');

  html = html.replace(/(<li[^>]*>.*?<\/li>\n?)+/g, (match) => `<ul class="my-2 space-y-1">${match}</ul>`);

  html = html.replace(/`(.*?)`/g, '<code class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-sm font-mono text-purple-600 dark:text-purple-400">$1</code>');

  html = html.replace(/^---$/gm, '<hr class="my-4 border-gray-200 dark:border-gray-700" />');

  html = html.replace(/\n\n/g, '<br /><br />');

  return html;
}

function renderTable(text: string): string {
  const tableRegex = /\|(.+)\|\n\|[-|\s]+\|\n((?:\|.+\|\n?)+)/g;

  return text.replace(tableRegex, (_match, headerRow, bodyRows) => {
    const headers = headerRow.split('|').map((h: string) => h.trim()).filter(Boolean);
    const rows = bodyRows.trim().split('\n').map((row: string) =>
      row.split('|').map((c: string) => c.trim()).filter(Boolean)
    );

    return `
      <div class="overflow-x-auto my-3">
        <table class="w-full text-sm border-collapse">
          <thead>
            <tr class="bg-gray-100 dark:bg-gray-800">
              ${headers.map((h: string) => `<th class="px-3 py-2 text-left font-semibold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">${h}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${rows.map((row: string[]) => `
              <tr class="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                ${row.map((cell: string) => `<td class="px-3 py-2 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400">${cell}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  });
}

function MarkdownMessage({ content }: { content: string }) {
  const rendered = useMemo(() => {
    let html = renderTable(content);
    html = parseMarkdown(html);
    return html;
  }, [content]);

  return (
    <div
      className="text-sm leading-relaxed"
      dangerouslySetInnerHTML={{ __html: rendered }}
    />
  );
}

export function AIAssistant() {
  const { user } = useAuth();
  const userRole = user?.role || 'doctor';

  const roleLabels: Record<string, string> = {
    super_admin: 'Super Admin',
    hospital_admin: 'Hospital Admin',
    doctor: 'Doctor',
    nurse: 'Nurse',
    receptionist: 'Receptionist',
    lab_technician: 'Lab Technician',
    pharmacist: 'Pharmacist',
    billing_staff: 'Billing Staff',
  };

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = loadChats(userRole);
    if (saved.length > 0) return saved;
    return [getWelcomeMessage(userRole, roleLabels[userRole] || userRole)];
  });
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    saveChats(userRole, messages);
  }, [messages, userRole]);

  const handleClearChat = useCallback(() => {
    const welcome = getWelcomeMessage(userRole, roleLabels[userRole] || userRole);
    setMessages([welcome]);
  }, [userRole]);

  const handleSend = async (customInput?: string) => {
    const text = customInput || inputValue;
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: text,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      const chatHistory = messages
        .filter(m => m.id !== 'welcome')
        .map(m => ({ role: m.sender === 'user' ? 'user' : 'assistant', content: m.content }));

      const res = await fetch(`${API_BASE}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: chatHistory, user_role: userRole }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: 'Request failed' }));
        throw new Error(err.detail || `HTTP ${res.status}`);
      }

      const data = await res.json();

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: data.response,
        sender: 'assistant',
        timestamp: new Date().toISOString(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: `## Error\n\nFailed to get AI response: ${error instanceof Error ? error.message : 'Unknown error'}\n\nMake sure Ollama is running: \`ollama serve\``,
        sender: 'assistant',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="-m-6 lg:-m-8 h-[calc(100vh-4rem)] flex flex-col">
      {/* Header */}
      <motion.div
        className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 px-6 py-4 flex items-center gap-4 flex-shrink-0 transition-colors"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="relative">
          <Brain3D size={50} showPulse={true} />
          <motion.div
            className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white dark:border-gray-900"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            AI Healthcare Assistant
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-xs">Mode: <span className="font-medium text-purple-600 dark:text-purple-400">{roleLabels[userRole]}</span> • Powered by Llama 3.2</p>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <motion.button
            onClick={handleClearChat}
            className="p-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/10 text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            title="Clear chat history"
          >
            <Trash2 size={18} />
          </motion.button>
          <div className="text-right hidden sm:block">
            <p className="text-xs text-gray-500 dark:text-gray-400">Messages</p>
            <p className="text-sm font-bold text-purple-600 dark:text-purple-400">{messages.filter(m => m.id !== 'welcome').length}</p>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-xs text-gray-500 dark:text-gray-400">Mode</p>
            <p className="text-sm font-bold text-blue-600 dark:text-blue-400">{roleLabels[userRole]}</p>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            <AnimatePresence>
              {messages.map((msg, index) => (
                <motion.div
                  key={msg.id}
                  className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20, delay: index * 0.05 }}
                >
                  {msg.sender === 'assistant' && (
                    <motion.div
                      className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0 shadow-md"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <Bot size={18} className="text-white" />
                    </motion.div>
                  )}

                  <div className={`max-w-[70%] ${msg.sender === 'user' ? 'order-first' : ''}`}>
                    <div className={`p-4 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-tr-md shadow-lg shadow-blue-200/50 dark:shadow-blue-900/50'
                        : 'bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-tl-md border border-gray-100 dark:border-gray-700'
                    }`}>
                      {msg.sender === 'assistant' ? (
                        <MarkdownMessage content={msg.content} />
                      ) : (
                        <p className="text-sm">{msg.content}</p>
                      )}
                    </div>

                    {msg.sender === 'assistant' && (
                      <motion.div
                        className="flex items-center gap-1.5 mt-2 ml-1"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                          <Copy size={13} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 dark:text-gray-500 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                          <ThumbsUp size={13} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 transition-colors">
                          <ThumbsDown size={13} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                          <RotateCcw size={13} />
                        </button>
                      </motion.div>
                    )}

                    <p className={`text-[10px] mt-1 ${msg.sender === 'user' ? 'text-right text-gray-400 dark:text-gray-500' : 'text-gray-400 dark:text-gray-500'}`}>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>

                  {msg.sender === 'user' && (
                    <motion.div
                      className="w-9 h-9 rounded-xl bg-gradient-to-br from-gray-600 to-gray-800 dark:from-gray-700 dark:to-gray-900 flex items-center justify-center flex-shrink-0 shadow-md"
                      whileHover={{ scale: 1.1, rotate: -5 }}
                    >
                      <User size={18} className="text-white" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  className="flex gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0 shadow-md">
                    <Bot size={18} className="text-white" />
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 px-4 py-3 rounded-2xl rounded-tl-md border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                            animate={{
                              y: [0, -6, 0],
                              scale: [1, 1.2, 1],
                            }}
                            transition={{
                              duration: 0.5,
                              repeat: Infinity,
                              delay: i * 0.12,
                              ease: 'easeInOut',
                            }}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400">Thinking...</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-100 dark:border-gray-800 px-6 py-4 bg-white dark:bg-gray-900 flex-shrink-0 transition-colors">
            <div className="flex items-center gap-3">
              <motion.button
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Paperclip size={18} />
              </motion.button>

              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about symptoms, drugs, procedures..."
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <motion.button
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mic size={18} />
              </motion.button>

              <motion.button
                onClick={() => handleSend()}
                disabled={!inputValue.trim() || isTyping}
                className="p-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-200/50 dark:shadow-purple-900/50 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send size={18} />
              </motion.button>
            </div>
            <p className="text-center text-[10px] text-gray-400 dark:text-gray-500 mt-2">
              AI-generated content may contain errors • Always verify with medical professionals
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <motion.div
          className="w-72 border-l border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 flex-shrink-0 overflow-y-auto hidden lg:block transition-colors"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="p-4 space-y-4">
            {/* Brain Card */}
            <Card className="overflow-hidden border-0 shadow-lg bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500">
              <CardContent className="p-5 text-center">
                <Brain3D size={120} showPulse={true} />
                <h3 className="text-white font-semibold mt-3 text-sm">Neural Processing Active</h3>
                <p className="text-purple-100 text-xs mt-1">Real-time analysis ready</p>
                <div className="flex justify-center gap-6 mt-4">
                  <div className="text-center">
                    <p className="text-xl font-bold text-white">98%</p>
                    <p className="text-[10px] text-purple-200">Accuracy</p>
                  </div>
                  <div className="w-px bg-purple-400/50" />
                  <div className="text-center">
                    <p className="text-xl font-bold text-white">1.2s</p>
                    <p className="text-[10px] text-purple-200">Response</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border border-gray-100 dark:border-gray-800 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={16} className="text-purple-600 dark:text-purple-400" />
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">Quick Actions</h3>
                </div>
                <div className="space-y-2">
                  {quickActions.map((action, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleSend(action.prompt)}
                      className="w-full flex items-center gap-3 p-2.5 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all text-left"
                      whileHover={{ x: 3 }}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center shadow-md`}>
                        <action.icon size={16} className="text-white" />
                      </div>
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{action.label}</span>
                    </motion.button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Try Asking */}
            <Card className="border border-gray-100 dark:border-gray-800 shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm mb-3">Try Asking</h3>
                <div className="space-y-1.5">
                  {suggestions.map((suggestion, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleSend(suggestion.text)}
                      className="w-full flex items-center gap-2.5 p-2.5 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left"
                      whileHover={{ x: 3 }}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      <suggestion.icon size={14} className={suggestion.color} />
                      <span className="text-xs text-gray-600 dark:text-gray-400">{suggestion.text}</span>
                    </motion.button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Disclaimer */}
            <div className="p-3 bg-amber-50 dark:bg-amber-900/10 rounded-xl border border-amber-200 dark:border-amber-900/30 transition-colors">
              <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                <strong>Disclaimer:</strong> This AI assistant provides supplementary information only.
                Always verify with qualified healthcare professionals.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
