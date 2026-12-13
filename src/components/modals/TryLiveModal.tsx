"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Phone,
  PhoneOff,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  CheckCircle2,
  Send,
  Zap,
} from "lucide-react";
import CornerTicks from "@/components/kit/CornerTicks";

interface TryLiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBusinessTrial?: () => void;
  onOpenCheckout?: () => void;
}

interface Message {
  sender: "caller" | "ai";
  text: string;
  time: string;
}

const PRESET_SCENARIOS = [
  {
    title: "After-Hours Service Call",
    prompt: "Hi, my AC stopped working and it's 9 PM. Can someone come tomorrow morning?",
    aiResponse:
      "Thanks for calling Apex Heating & Air! I can definitely help schedule an emergency service visit for tomorrow morning. May I have your name and street address?",
  },
  {
    title: "Pricing & Availability",
    prompt: "What is your hourly rate for emergency plumbing repairs?",
    aiResponse:
      "Our standard service fee is $85 with transparent upfront pricing before any work begins. I can send a technician out within the hour. Would you like me to book your spot?",
  },
  {
    title: "Job Quote & Details",
    prompt: "I need an estimate for installing a new hot water heater.",
    aiResponse:
      "I'd be glad to arrange a technician for a free on-site estimate! What's the best phone number and address for our team to contact you?",
  },
];

export default function TryLiveModal({
  isOpen,
  onClose,
  onOpenBusinessTrial,
  onOpenCheckout,
}: TryLiveModalProps) {
  const [callActive, setCallActive] = useState<boolean>(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: "Thank you for calling DigiMade AI Demo! How can I assist your business today?",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState<string>("");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Keyboard escape to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Speech synthesis for AI responses
  const speakText = (text: string) => {
    if (isMuted || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
    }
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || !callActive) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: Message = { sender: "caller", text: query, time: timeStr };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage("");

    // Generate intelligent AI response
    setTimeout(() => {
      let responseText =
        "Thank you! I've logged your request into our CRM. Is there anything else I can capture for you?";

      const lower = query.toLowerCase();
      if (lower.includes("ac") || lower.includes("heating") || lower.includes("water") || lower.includes("plumb")) {
        responseText =
          "Got it! I've noted that as an urgent service request and notified your dispatch technician via Base44 integration.";
      } else if (lower.includes("price") || lower.includes("rate") || lower.includes("cost")) {
        responseText =
          "Our AI receptionist provides full 24/7 call coverage for just $29.99 setup + $20/month with zero hidden fees!";
      } else if (lower.includes("hour") || lower.includes("open") || lower.includes("time")) {
        responseText =
          "DigiMade AI operates 24 hours a day, 7 days a week, guaranteeing zero missed calls even during holidays!";
      }

      const aiMsg: Message = { sender: "ai", text: responseText, time: timeStr };
      setMessages((prev) => [...prev, aiMsg]);
      speakText(responseText);
    }, 600);
  };

  const handleScenarioClick = (scenario: (typeof PRESET_SCENARIOS)[0]) => {
    handleSendMessage(scenario.prompt);
  };

  const handleEndCall = () => {
    setCallActive(false);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const handleRestartCall = () => {
    setCallActive(true);
    const initialText = "Thank you for calling DigiMade AI Demo! How can I assist your business today?";
    setMessages([
      {
        sender: "ai",
        text: initialText,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    speakText(initialText);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.25 }}
          className="kit-glass relative w-full max-w-3xl border border-accent/30 p-6 sm:p-8 shadow-2xl text-foreground overflow-hidden"
        >
          <CornerTicks size="0.875rem" />

          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)]">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 border border-accent/30 text-accent">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl text-foreground">
                  Interactive AI Receptionist — Live Demo
                </h3>
                <p className="font-mono text-xs text-muted-foreground">
                  Try it live • Instant voice & call processing • No sales call needed
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Call Status & Waveform */}
          <div className="kit-card my-5 p-4 border border-accent/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-3 h-3 rounded-full ${
                  callActive ? "bg-accent animate-pulse" : "bg-muted-foreground"
                }`}
              />
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                {callActive ? "VOICE RECEPTIONIST LIVE (0:14)" : "CALL COMPLETED"}
              </span>
            </div>

            {/* Audio Waveform indicator */}
            {callActive && (
              <div className="flex items-center gap-1 h-6">
                {[40, 75, 100, 50, 90, 60, 30, 85, 45, 95].map((height, i) => (
                  <div
                    key={i}
                    style={{
                      height: isSpeaking ? `${height}%` : "30%",
                      transition: "height 0.15s ease",
                    }}
                    className="w-1 bg-accent rounded-full opacity-80"
                  />
                ))}
              </div>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsMuted(!isMuted)}
                className={`p-2 border text-xs font-mono flex items-center gap-1.5 transition-colors ${
                  isMuted
                    ? "bg-foreground/10 text-muted-foreground border-[color-mix(in_srgb,var(--foreground)_20%,transparent)]"
                    : "bg-accent/10 text-accent border-accent/30"
                }`}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span>{isMuted ? "Audio Muted" : "Audio On"}</span>
              </button>

              {callActive ? (
                <button
                  type="button"
                  onClick={handleEndCall}
                  className="px-3 py-2 bg-red-500/20 text-red-400 border border-red-500/40 text-xs font-mono flex items-center gap-1 hover:bg-red-500/30 transition-colors"
                >
                  <PhoneOff className="w-4 h-4" />
                  <span>End Test</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRestartCall}
                  className="px-3 py-2 bg-accent text-accent-foreground text-xs font-mono font-bold flex items-center gap-1 hover:brightness-110 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Restart Call</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Scenario Buttons */}
          {callActive && (
            <div className="mb-4">
              <p className="font-mono text-xs text-muted-foreground mb-2">
                Click a simulated caller prompt:
              </p>
              <div className="flex flex-wrap gap-2">
                {PRESET_SCENARIOS.map((sc, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleScenarioClick(sc)}
                    className="kit-card px-3 py-1.5 border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] hover:border-accent/40 text-xs font-sans text-left transition-colors flex items-center gap-1.5"
                  >
                    <Zap className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>{sc.title}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Conversation Transcript Log */}
          <div className="kit-card h-56 overflow-y-auto p-4 border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] space-y-3 mb-4 text-sm font-sans">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  m.sender === "caller" ? "items-end" : "items-start"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-[10px] text-muted-foreground uppercase">
                    {m.sender === "caller" ? "You (Caller)" : "DigiMade AI Receptionist"}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground">{m.time}</span>
                </div>
                <div
                  className={`p-3 max-w-[85%] ${
                    m.sender === "caller"
                      ? "bg-accent/15 border border-accent/30 text-foreground"
                      : "bg-[color-mix(in_srgb,var(--foreground)_8%,transparent)] border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] text-foreground"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Box for typing custom caller message */}
          {callActive && (
            <div className="flex items-center gap-2 mb-6">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Type your message as a caller..."
                className="flex-1 px-4 py-2.5 bg-card border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent"
              />
              <button
                onClick={() => handleSendMessage()}
                className="btn-primary h-10 px-4 flex items-center gap-1"
              >
                <Send className="w-4 h-4" />
                <span className="btn-label">Send</span>
              </button>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-4 border-t border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              <span>Base44 Backend Logged • CRM Sync Ready</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              {onOpenBusinessTrial && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBusinessTrial();
                  }}
                  className="btn-secondary text-xs h-9 flex-1 sm:flex-initial"
                >
                  <span className="btn-label">Try With Your Business</span>
                </button>
              )}
              {onOpenCheckout && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCheckout();
                  }}
                  className="btn-primary text-xs h-9 flex-1 sm:flex-initial"
                >
                  <span className="btn-label">I Want To Pay ($20/mo)</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
