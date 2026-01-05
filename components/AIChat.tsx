import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Modality } from "@google/genai";
import { Task } from '../types';

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
  tasks: Task[];
}

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  isAudioPlaying?: boolean;
}

export const AIChat: React.FC<AIChatProps> = ({ isOpen, onClose, tasks }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 'init', role: 'model', text: 'Hi! I can help you manage your tasks. Ask me anything about your schedule.' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: inputText };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // We create a new chat each time to ensure the context (tasks) is fresh
      // In a more complex app, we might append the tasks as a system update
      const chat = ai.chats.create({
        model: 'gemini-3-pro-preview',
        config: {
          systemInstruction: `You are a helpful and energetic task assistant for a "Focus To-Do" app. 
          Here is the user's current task list in JSON format: ${JSON.stringify(tasks)}.
          
          Guidelines:
          1. Be concise and motivating.
          2. When asked about tasks, refer to the list provided.
          3. If the user asks to add a task, suggest the details but remind them to use the "Add Task" button (as you can't modify the list directly yet).
          4. Use formatting (bolding) for task titles.
          `,
        },
      });

      // Send history + new message
      // Note: For simplicity in this ephemeral chat, we are just sending the new message with the fresh system context.
      // Ideally, we would maintain history in the chat session object.
      // To simulate history with the fresh task context, we could send the history as text, but let's just send the new prompt for now
      // assuming the user query is self-contained or the system instruction context is enough.
      // For a persistent chat feel, we'd keep the session instance, but then we'd need to update system instructions which isn't dynamic in the same way.
      // Let's pass the conversation history manually if needed, but for "Ask about my tasks", single turn or short memory is often fine.
      
      // Let's attempt to use the history from state for a better experience, but rebuilding the chat object to inject new tasks.
      const history = messages.filter(m => m.id !== 'init').map(m => ({
        role: m.role,
        parts: [{ text: m.text }],
      }));

      const result = await chat.sendMessage({
        message: inputText,
      });

      const responseText = result.text || "I'm having trouble thinking right now.";
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText
      }]);

    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Sorry, I encountered an error connecting to Gemini."
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const playTTS = async (text: string, messageId: string) => {
    try {
      // Toggle playing state (visual only for now, logic below)
      setMessages(prev => prev.map(m => m.id === messageId ? { ...m, isAudioPlaying: true } : m));

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      
      if (!base64Audio) throw new Error("No audio data");

      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      
      const ctx = audioContextRef.current;
      
      // Decode
      const binaryString = atob(base64Audio);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      
      const audioBuffer = await ctx.decodeAudioData(bytes.buffer);
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.start();
      
      source.onended = () => {
         setMessages(prev => prev.map(m => m.id === messageId ? { ...m, isAudioPlaying: false } : m));
      };

    } catch (e) {
      console.error("TTS Error", e);
      setMessages(prev => prev.map(m => m.id === messageId ? { ...m, isAudioPlaying: false } : m));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 bg-background-dark/95 backdrop-blur-sm z-40 flex flex-col animate-in slide-in-from-bottom duration-300">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-5 border-b border-divider bg-background-dark/50">
        <h2 className="text-white text-lg font-bold flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">sparkle</span>
          Gemini Assistant
        </h2>
        <button onClick={onClose} className="text-text-secondary hover:text-white">
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] p-3 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-primary text-white rounded-br-none' 
                : 'bg-card-dark border border-divider text-text-main rounded-bl-none'
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              {msg.role === 'model' && (
                <button 
                  onClick={() => playTTS(msg.text, msg.id)}
                  disabled={msg.isAudioPlaying}
                  className={`mt-2 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide transition-colors ${msg.isAudioPlaying ? 'text-primary' : 'text-text-muted hover:text-white'}`}
                >
                  <span className="material-symbols-outlined text-[14px]">
                    {msg.isAudioPlaying ? 'volume_up' : 'volume_mute'}
                  </span>
                  {msg.isAudioPlaying ? 'Playing...' : 'Read Aloud'}
                </button>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-card-dark border border-divider p-3 rounded-2xl rounded-bl-none flex gap-1 items-center">
                <div className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce delay-75" />
                <div className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce delay-150" />
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-background-dark border-t border-divider">
        <div className="relative flex items-center">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask about your tasks..."
            className="w-full bg-input-bg border border-divider rounded-full py-3 pl-4 pr-12 text-white placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
          />
          <button 
            onClick={handleSendMessage}
            disabled={isLoading || !inputText.trim()}
            className="absolute right-1.5 p-2 bg-primary text-white rounded-full hover:bg-primary-hover disabled:opacity-50 disabled:hover:bg-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[20px] block">arrow_upward</span>
          </button>
        </div>
      </div>
    </div>
  );
};