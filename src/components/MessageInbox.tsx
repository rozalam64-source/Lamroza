import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Trash2, Calendar, MessageSquare, Inbox } from 'lucide-react';
import { VisitorMessage } from '../types';

interface MessageInboxProps {
  messages: VisitorMessage[];
  onDeleteMessage: (id: string) => void;
  onClearAll: () => void;
  themeId?: string;
}

export default function MessageInbox({ messages, onDeleteMessage, onClearAll, themeId }: MessageInboxProps) {
  const isDark = themeId === 'charcoal-obsidian';

  return (
    <div className={`border rounded-2xl p-6 md:p-8 shadow-sm h-full flex flex-col transition-all duration-300 ${
      isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'
    }`}>
      <div className={`flex items-center justify-between mb-6 pb-4 border-b ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
        <div>
          <h3 className={`text-xl font-bold font-display flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
            <Inbox className="w-5 h-5 text-indigo-400" />
            Interactive Message Hub
          </h3>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Messages left by visitors/recruiters (stored in your browser)
          </p>
        </div>
        {messages.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-xs font-semibold text-red-500 hover:text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto max-h-[400px] pr-2 no-scrollbar">
        <AnimatePresence initial={false}>
          {messages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`flex flex-col items-center justify-center py-12 text-center ${isDark ? 'text-slate-500' : 'text-slate-400'}`}
            >
              <Mail className={`w-12 h-12 stroke-[1.5] mb-3 ${isDark ? 'text-slate-600' : 'text-slate-300'}`} />
              <p className={`font-semibold text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Inbox is empty</p>
              <p className="text-xs mt-1 max-w-[240px]">
                Try sending a test message from the contact form to see it arrive here instantly!
              </p>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg, index) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25, delay: index * 0.05 }}
                  className={`border rounded-xl p-4 transition-colors relative group ${
                    isDark 
                      ? 'bg-slate-950/40 hover:bg-slate-950/70 border-slate-850' 
                      : 'bg-slate-50 hover:bg-slate-100/75 border-slate-100'
                  }`}
                >
                  <button
                    onClick={() => onDeleteMessage(msg.id)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors md:opacity-0 md:group-hover:opacity-100 p-1 rounded-md hover:bg-red-50"
                    title="Delete message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center uppercase shrink-0 ${
                      isDark ? 'bg-slate-850 text-sky-400' : 'bg-gradient-to-tr from-sky-100 to-indigo-100 text-sky-700'
                    }`}>
                      {msg.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0 pr-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                        <h4 className={`font-semibold text-sm truncate ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{msg.name}</h4>
                        <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {msg.timestamp}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mb-2 truncate font-mono">{msg.email}</p>
                      <div className={`text-xs leading-relaxed rounded-lg p-2.5 shadow-2xs border ${
                        isDark 
                          ? 'bg-slate-900 border-slate-850 text-slate-300' 
                          : 'bg-white border-slate-100 text-slate-600'
                      }`}>
                        {msg.message}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
