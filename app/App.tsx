import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, ChevronLeft, MessageSquare, Mic, Edit3, Languages, Heart, FileText, ShieldAlert, Smile, Grid3x3, Settings, Maximize2 } from 'lucide-react';

type PanelState = null | 'compact' | 'hub' | 'catchup' | 'voice' | 'writing' | 'translate' | 'sentiment' | 'document' | 'fakenews' | 'fun' | 'dashboard' | 'settings';

export default function App() {
  const [isHovered, setIsHovered] = useState(false);
  const [activePanel, setActivePanel] = useState<PanelState>(null);

  const isExpanded = activePanel !== null;

  // Context-aware indicators (simulate)
  const unreadCount = 12;
  const hasVoiceNotes = true;
  const hasDocument = true;
  const emotionDetected = true;
  const hasForwardedMessage = true;

  // Panel sizing based on state
  const getPanelDimensions = () => {
    if (activePanel === 'compact') {
      return {
        width: '280px',
        height: '420px',
        top: 'auto',
        bottom: '8rem',
        right: '1.5rem',
      };
    }
    return {
      width: '420px',
      height: '85vh',
      top: '1.5rem',
      bottom: 'auto',
      right: '1.5rem',
    };
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0b141a]">
      {/* WhatsApp Chat Background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDIpIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI3BhdHRlcm4pIi8+PC9zdmc+')] opacity-30"></div>

      {/* Chat Header */}
      <div className="relative z-10 bg-[#202c33] px-6 py-4 flex items-center gap-4 border-b border-white/5">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00a884] to-[#008069] flex items-center justify-center text-white font-medium">
          A
        </div>
        <div className="flex-1">
          <h2 className="text-white/90 font-medium">Alex Rivera</h2>
          <p className="text-white/50 text-sm">online</p>
        </div>
      </div>

      {/* Chat Messages */}
      <motion.div
        className="relative z-10 px-6 py-8 space-y-4 overflow-y-auto h-[calc(100vh-140px)]"
        animate={{
          filter: isExpanded ? 'blur(8px)' : 'blur(0px)',
          opacity: isExpanded ? 0.4 : 1,
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Sample messages */}
        <div className="flex items-start gap-3">
          <div className="bg-[#202c33] rounded-2xl rounded-tl-sm px-4 py-3 max-w-md">
            <p className="text-white/90 text-sm leading-relaxed">
              Hey! Can you help me with something?
            </p>
            <span className="text-white/40 text-xs mt-1 block">10:32 AM</span>
          </div>
        </div>

        <div className="flex justify-end">
          <div className="bg-[#005c4b] rounded-2xl rounded-tr-sm px-4 py-3 max-w-md">
            <p className="text-white/90 text-sm leading-relaxed">
              Of course! What do you need?
            </p>
            <span className="text-white/40 text-xs mt-1 block text-right">10:33 AM</span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="bg-[#202c33] rounded-2xl rounded-tl-sm px-4 py-3 max-w-md">
            <p className="text-white/90 text-sm leading-relaxed">
              I need to summarize this long document for a meeting tomorrow morning.
            </p>
            <span className="text-white/40 text-xs mt-1 block">10:34 AM</span>
          </div>
        </div>
      </motion.div>

      {/* Message Input */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 z-10 bg-[#202c33] px-6 py-4 border-t border-white/5"
        animate={{
          filter: isExpanded ? 'blur(8px)' : 'blur(0px)',
          opacity: isExpanded ? 0.4 : 1,
        }}
        transition={{ duration: 0.4 }}
      >
        <div className="bg-[#2a3942] rounded-xl px-4 py-3 flex items-center gap-3">
          <input
            type="text"
            placeholder="Type a message"
            className="flex-1 bg-transparent text-white/90 placeholder-white/40 outline-none text-sm"
          />
          <button className="text-white/40 hover:text-white/60 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5z" fill="currentColor" opacity="0.4"/>
              <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </motion.div>

      {/* Dimming Overlay */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActivePanel(null)}
          />
        )}
      </AnimatePresence>

      {/* Main Floating Panel Container */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="absolute z-40"
            initial={{
              bottom: '8rem',
              right: '3rem',
              width: '4rem',
              height: '4rem',
            }}
            animate={getPanelDimensions()}
            exit={{
              bottom: '8rem',
              right: '3rem',
              top: 'auto',
              width: '4rem',
              height: '4rem',
            }}
            transition={{
              type: 'spring',
              damping: 28,
              stiffness: 180,
              duration: 0.7,
            }}
          >
            {/* Ambient Glow */}
            <motion.div
              className="absolute -inset-6 rounded-[28px] pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="w-full h-full rounded-[28px] bg-gradient-to-br from-[#00a884]/30 via-[#0ea5e9]/30 to-transparent blur-3xl"></div>
            </motion.div>

            {/* Main Glass Panel */}
            <motion.div
              className="relative w-full h-full rounded-[22px] overflow-hidden"
              initial={{ borderRadius: '50%' }}
              animate={{ borderRadius: '22px' }}
              exit={{ borderRadius: '50%' }}
              transition={{ duration: 0.5 }}
            >
              {/* Glass Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a2730]/95 to-[#0f1921]/95 backdrop-blur-3xl"></div>

              {/* Glowing Border */}
              <div className="absolute inset-0 rounded-[22px] border border-white/10 shadow-[0_0_30px_rgba(0,168,132,0.2),inset_0_0_40px_rgba(14,165,233,0.08)]"></div>

              {/* Reflection Highlight */}
              <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-white/8 to-transparent rounded-t-[22px]"></div>

              {/* Content Container with Sliding Panels */}
              <div className="relative w-full h-full overflow-hidden">
                <AnimatePresence mode="wait">
                  {activePanel === 'compact' && (
                    <CompactPanel 
                      key="compact" 
                      onSelectFeature={setActivePanel} 
                      onExpand={() => setActivePanel('hub')}
                      onClose={() => setActivePanel(null)} 
                      unreadCount={unreadCount} 
                      hasVoiceNotes={hasVoiceNotes} 
                      hasDocument={hasDocument} 
                      emotionDetected={emotionDetected} 
                      hasForwardedMessage={hasForwardedMessage} 
                    />
                  )}
                  {activePanel === 'hub' && <FeatureHubPanel key="hub" onSelectFeature={setActivePanel} onClose={() => setActivePanel(null)} unreadCount={unreadCount} hasVoiceNotes={hasVoiceNotes} hasDocument={hasDocument} emotionDetected={emotionDetected} hasForwardedMessage={hasForwardedMessage} />}
                  {activePanel === 'catchup' && <CatchUpPanel key="catchup" onBack={() => setActivePanel('hub')} onClose={() => setActivePanel(null)} />}
                  {activePanel === 'voice' && <VoiceNotesPanel key="voice" onBack={() => setActivePanel('hub')} onClose={() => setActivePanel(null)} />}
                  {activePanel === 'writing' && <WritingAssistantPanel key="writing" onBack={() => setActivePanel('hub')} onClose={() => setActivePanel(null)} />}
                  {activePanel === 'sentiment' && <SentimentPanel key="sentiment" onBack={() => setActivePanel('hub')} onClose={() => setActivePanel(null)} />}
                  {activePanel === 'document' && <DocumentPanel key="document" onBack={() => setActivePanel('hub')} onClose={() => setActivePanel(null)} />}
                  {activePanel === 'fakenews' && <FakeNewsPanel key="fakenews" onBack={() => setActivePanel('hub')} onClose={() => setActivePanel(null)} />}
                  {activePanel === 'settings' && <SettingsPanel key="settings" onBack={() => setActivePanel('hub')} onClose={() => setActivePanel(null)} />}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Blur overlay around the AI button */}
      {!isExpanded && (
        <motion.div
          className="absolute bottom-24 right-8 w-32 h-32 pointer-events-none"
          animate={{
            opacity: isHovered ? 0.3 : 0.15,
          }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-[#00a884]/40 via-[#0ea5e9]/40 to-transparent blur-3xl rounded-full"></div>
        </motion.div>
      )}

      {/* Floating AI Assistant Button */}
      {!isExpanded && (
        <motion.div
          className="absolute bottom-32 right-12 z-50"
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActivePanel('compact')}
        >
          {/* Tooltip */}
          <motion.div
            className="absolute bottom-full mb-3 right-0 whitespace-nowrap pointer-events-none"
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              y: isHovered ? 0 : 10,
            }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-[#1a2730]/95 backdrop-blur-xl px-4 py-2 rounded-xl border border-white/10 shadow-2xl">
              <p className="text-white/90 text-sm font-medium">AI Assistant</p>
            </div>
          </motion.div>

          {/* Outer Glow Ring - Breathing Animation */}
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-full h-full rounded-full bg-gradient-to-tr from-[#00a884] to-[#0ea5e9] blur-xl"></div>
          </motion.div>

          {/* Main Glassmorphism Button */}
          <motion.button
            className="relative w-16 h-16 rounded-full cursor-pointer overflow-hidden group"
            whileHover={{ rotate: [0, -5, 5, -5, 0] }}
            transition={{ duration: 0.5 }}
          >
            {/* Glass Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-2xl"></div>

            {/* Subtle Border */}
            <div className="absolute inset-0 rounded-full border border-white/20 shadow-2xl"></div>

            {/* Inner Glow - Pulse Animation */}
            <motion.div
              className="absolute inset-2 rounded-full bg-gradient-to-br from-[#00a884]/30 to-[#0ea5e9]/30 blur-md"
              animate={{
                opacity: [0.4, 0.8, 0.4],
                scale: [0.9, 1, 0.9],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            ></motion.div>

            {/* Reflection Highlight */}
            <div className="absolute top-2 left-2 right-2 h-8 bg-gradient-to-b from-white/30 to-transparent rounded-full blur-sm"></div>

            {/* AI Sparkle Icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Sparkles
                  className="w-7 h-7 text-white drop-shadow-[0_0_8px_rgba(0,168,132,0.8)]"
                  strokeWidth={2}
                />
              </motion.div>

              {/* Sparkle Particles */}
              <motion.div
                className="absolute"
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  rotate: [0, 180],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
              >
                <div className="w-1 h-1 bg-white rounded-full blur-[1px] absolute -top-6 left-0"></div>
              </motion.div>

              <motion.div
                className="absolute"
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  rotate: [0, -180],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1,
                  delay: 0.5,
                }}
              >
                <div className="w-1 h-1 bg-[#0ea5e9] rounded-full blur-[1px] absolute top-6 right-0"></div>
              </motion.div>

              <motion.div
                className="absolute"
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  rotate: [0, 90],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1,
                  delay: 1,
                }}
              >
                <div className="w-1 h-1 bg-[#00a884] rounded-full blur-[1px] absolute -left-6 top-0"></div>
              </motion.div>
            </div>

            {/* Hover Glow Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-[#00a884]/0 to-[#0ea5e9]/0 rounded-full"
              animate={{
                opacity: isHovered ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              style={{
                backgroundImage: 'linear-gradient(135deg, rgba(0,168,132,0.3), rgba(14,165,233,0.3))',
              }}
            ></motion.div>
          </motion.button>

          {/* Ambient Light Reflection */}
          <motion.div
            className="absolute -inset-4 rounded-full pointer-events-none"
            animate={{
              opacity: isHovered ? 0.4 : 0.2,
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.4 }}
          >
            <div className="w-full h-full rounded-full bg-gradient-to-t from-[#00a884]/20 to-transparent blur-2xl"></div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

// Compact Panel Component - DEFAULT VIEW
function CompactPanel({ onSelectFeature, onExpand, onClose, unreadCount, hasVoiceNotes, hasDocument, emotionDetected, hasForwardedMessage }: { 
  onSelectFeature: (panel: PanelState) => void;
  onExpand: () => void;
  onClose: () => void;
  unreadCount: number;
  hasVoiceNotes: boolean;
  hasDocument: boolean;
  emotionDetected: boolean;
  hasForwardedMessage: boolean;
}) {
  const features = [
    { id: 'catchup', icon: MessageSquare, label: 'Catch Up', color: 'from-[#00a884] to-[#008069]', hasIndicator: unreadCount > 0, indicatorText: `${unreadCount}` },
    { id: 'voice', icon: Mic, label: 'Voice Notes', color: 'from-[#0ea5e9] to-[#0284c7]', hasIndicator: hasVoiceNotes, indicatorDot: true, dotColor: '#0ea5e9' },
    { id: 'writing', icon: Edit3, label: 'Smart Replies', color: 'from-[#8b5cf6] to-[#6d28d9]', hasIndicator: false },
    { id: 'translate', icon: Languages, label: 'Translation', color: 'from-[#00a884] to-[#008069]', hasIndicator: false },
    { id: 'sentiment', icon: Heart, label: 'Sentiment', color: 'from-[#f97316] to-[#ea580c]', hasIndicator: emotionDetected, indicatorDot: true, dotColor: '#f97316' },
    { id: 'document', icon: FileText, label: 'Documents', color: 'from-[#0ea5e9] to-[#0284c7]', hasIndicator: hasDocument, indicatorText: 'PDF' },
    { id: 'fakenews', icon: ShieldAlert, label: 'Fact Check', color: 'from-[#ef4444] to-[#dc2626]', hasIndicator: hasForwardedMessage, indicatorDot: true, dotColor: '#ef4444' },
    { id: 'fun', icon: Smile, label: 'Fun Tools', color: 'from-[#ec4899] to-[#be185d]', hasIndicator: false },
    { id: 'dashboard', icon: Grid3x3, label: 'Dashboard', color: 'from-[#00a884] to-[#0284c7]', hasIndicator: false },
    { id: 'settings', icon: Settings, label: 'Settings', color: 'from-[#6b7280] to-[#4b5563]', hasIndicator: false },
  ];

  return (
    <motion.div
      className="relative h-full flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Compact Header */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#00a884]/30 to-[#0ea5e9]/30 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white drop-shadow-[0_0_6px_rgba(0,168,132,0.8)]" strokeWidth={2} />
          </div>
          <h3 className="text-white/90 font-medium text-sm">Assistant</h3>
        </div>

        <div className="flex items-center gap-1">
          {/* Expand Button */}
          <button
            onClick={onExpand}
            className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group"
            title="Expand"
          >
            <Maximize2 className="w-3.5 h-3.5 text-white/60 group-hover:text-white/90" strokeWidth={2} />
          </button>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group"
            title="Close"
          >
            <X className="w-3.5 h-3.5 text-white/60 group-hover:text-white/90" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Scrollable Feature List */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2 scrollbar-hide">
        {features.map((feature, index) => (
          <motion.button
            key={feature.id}
            onClick={() => onSelectFeature(feature.id as PanelState)}
            className="relative group w-full"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 + index * 0.03, duration: 0.3 }}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="relative rounded-xl overflow-hidden">
              {/* Glass Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/8 to-white/4 backdrop-blur-xl group-hover:from-white/12 group-hover:to-white/6 transition-all duration-300"></div>
              <div className="absolute inset-0 rounded-xl border border-white/10 group-hover:border-white/20 transition-colors"></div>

              {/* Gradient Hover Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

              <div className="relative px-3 py-2.5 flex items-center gap-3">
                {/* Icon */}
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center shrink-0 shadow-sm group-hover:shadow-md transition-shadow`}>
                  <feature.icon className="w-4 h-4 text-white" strokeWidth={2} />
                </div>

                {/* Label */}
                <span className="text-white/90 text-sm font-medium flex-1 text-left">{feature.label}</span>

                {/* Contextual Indicator */}
                {feature.hasIndicator && (
                  <div className="shrink-0">
                    {feature.indicatorText && (
                      <div className={`px-1.5 py-0.5 rounded-md bg-gradient-to-r ${feature.color} text-white text-[10px] font-semibold min-w-[20px] text-center`}>
                        {feature.indicatorText}
                      </div>
                    )}
                    {feature.indicatorDot && (
                      <motion.div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: feature.dotColor }}
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.8, 1, 0.8],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                      />
                    )}
                  </div>
                )}

                {/* Arrow */}
                <ChevronLeft className="w-3.5 h-3.5 text-white/30 rotate-180 group-hover:text-white/50 group-hover:translate-x-0.5 transition-all shrink-0" strokeWidth={2} />
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Footer */}
      <motion.div
        className="px-4 py-2.5 border-t border-white/5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <p className="text-white/40 text-[10px] text-center">
          Powered by AI
        </p>
      </motion.div>
    </motion.div>
  );
}

// Feature Hub Panel Component
function FeatureHubPanel({ onSelectFeature, onClose, unreadCount, hasVoiceNotes, hasDocument, emotionDetected, hasForwardedMessage }: { 
  onSelectFeature: (panel: PanelState) => void; 
  onClose: () => void;
  unreadCount: number;
  hasVoiceNotes: boolean;
  hasDocument: boolean;
  emotionDetected: boolean;
  hasForwardedMessage: boolean;
}) {
  const features = [
    { id: 'catchup', icon: MessageSquare, label: 'Catch Up Summary', color: 'from-[#00a884] to-[#008069]', hasIndicator: unreadCount > 0, indicatorText: `${unreadCount}`, glowIntensity: unreadCount > 10 ? 'strong' : 'normal' },
    { id: 'voice', icon: Mic, label: 'Voice Notes', color: 'from-[#0ea5e9] to-[#0284c7]', hasIndicator: hasVoiceNotes, indicatorIcon: 'wave', glowIntensity: hasVoiceNotes ? 'strong' : 'normal' },
    { id: 'writing', icon: Edit3, label: 'Smart Replies', color: 'from-[#8b5cf6] to-[#6d28d9]', hasIndicator: false },
    { id: 'translate', icon: Languages, label: 'Translation', color: 'from-[#00a884] to-[#008069]', hasIndicator: false },
    { id: 'sentiment', icon: Heart, label: 'Sentiment', color: 'from-[#f97316] to-[#ea580c]', hasIndicator: emotionDetected, indicatorIcon: 'pulse', glowIntensity: emotionDetected ? 'pulse' : 'normal' },
    { id: 'document', icon: FileText, label: 'Documents', color: 'from-[#0ea5e9] to-[#0284c7]', hasIndicator: hasDocument, indicatorText: 'PDF', glowIntensity: hasDocument ? 'strong' : 'normal' },
    { id: 'fakenews', icon: ShieldAlert, label: 'Fact Check', color: 'from-[#ef4444] to-[#dc2626]', hasIndicator: hasForwardedMessage, indicatorIcon: 'alert', glowIntensity: hasForwardedMessage ? 'strong' : 'normal' },
    { id: 'fun', icon: Smile, label: 'Fun Tools', color: 'from-[#ec4899] to-[#be185d]', hasIndicator: false },
    { id: 'dashboard', icon: Grid3x3, label: 'Dashboard', color: 'from-[#00a884] to-[#0284c7]', hasIndicator: false },
    { id: 'settings', icon: Settings, label: 'Settings', color: 'from-[#6b7280] to-[#4b5563]', hasIndicator: false },
  ];

  return (
    <motion.div
      className="relative h-full flex flex-col p-6"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00a884]/30 to-[#0ea5e9]/30 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white drop-shadow-[0_0_8px_rgba(0,168,132,0.8)]" strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-white/90 font-semibold text-lg tracking-tight">
              Smart Chat Assistant
            </h2>
            <p className="text-white/50 text-xs">Choose what you want to do</p>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group"
        >
          <X className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
        </button>
      </div>

      {/* Feature Grid */}
      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3 pb-6">
          {features.map((feature, index) => (
            <motion.button
              key={feature.id}
              onClick={() => onSelectFeature(feature.id as PanelState)}
              className="relative group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05, duration: 0.4 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Context Glow */}
              {feature.glowIntensity === 'strong' && (
                <motion.div
                  className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${feature.color} blur-xl opacity-40`}
                  animate={{
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              )}
              {feature.glowIntensity === 'pulse' && (
                <motion.div
                  className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${feature.color} blur-xl`}
                  animate={{
                    opacity: [0.2, 0.4, 0.2],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              )}

              <div className="relative rounded-2xl overflow-hidden h-28">
                {/* Glass Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl group-hover:from-white/15 group-hover:to-white/8 transition-all duration-300"></div>
                <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-white/20 transition-colors"></div>

                {/* Gradient Overlay on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                <div className="relative h-full flex flex-col items-center justify-center p-4 text-center gap-2">
                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}>
                    <feature.icon className="w-5 h-5 text-white" strokeWidth={2} />
                  </div>

                  {/* Label */}
                  <span className="text-white/90 text-xs font-medium leading-tight">{feature.label}</span>

                  {/* Contextual Indicator */}
                  {feature.hasIndicator && (
                    <div className="absolute top-2 right-2">
                      {feature.indicatorText && (
                        <div className={`px-2 py-0.5 rounded-full bg-gradient-to-r ${feature.color} text-white text-[10px] font-semibold shadow-lg`}>
                          {feature.indicatorText}
                        </div>
                      )}
                      {feature.indicatorIcon === 'wave' && (
                        <motion.div
                          className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#0ea5e9]/80 to-[#0284c7]/80 flex items-center justify-center"
                          animate={{
                            scale: [1, 1.1, 1],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                          }}
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                            <path d="M2 12h4l3-9 4 18 3-9h4"/>
                          </svg>
                        </motion.div>
                      )}
                      {feature.indicatorIcon === 'pulse' && (
                        <motion.div
                          className="w-3 h-3 rounded-full bg-[#f97316]"
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.8, 1, 0.8],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                          }}
                        />
                      )}
                      {feature.indicatorIcon === 'alert' && (
                        <motion.div
                          className="w-5 h-5 rounded-full bg-gradient-to-br from-[#ef4444] to-[#dc2626] flex items-center justify-center"
                          animate={{
                            scale: [1, 1.1, 1],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                          }}
                        >
                          <span className="text-white text-[10px] font-bold">!</span>
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>

                {/* Ripple Effect on Click */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.color}`}
                    initial={{ scale: 0, opacity: 0.5 }}
                    whileTap={{ scale: 2, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <motion.div
        className="pt-4 border-t border-white/5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-white/40 text-xs text-center">
          Powered by AI • Context-aware intelligence
        </p>
      </motion.div>
    </motion.div>
  );
}

// Catch Up Panel
function CatchUpPanel({ onBack, onClose }: { onBack: () => void; onClose: () => void }) {
  return (
    <motion.div
      className="relative h-full flex flex-col p-6"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header with Back Button */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group"
          >
            <ChevronLeft className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00a884]/30 to-[#008069]/30 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-white drop-shadow-[0_0_8px_rgba(0,168,132,0.8)]" strokeWidth={2} />
          </div>
          <h2 className="text-white/90 font-semibold text-lg tracking-tight">Catch Up Instantly</h2>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group"
        >
          <X className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <motion.div
            className="absolute -inset-4 rounded-full bg-gradient-to-br from-[#00a884]/30 to-[#008069]/30 blur-2xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
            }}
          />
          <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00a884]/30 to-[#008069]/30 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <MessageSquare className="w-10 h-10 text-[#00a884]" strokeWidth={2} />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center space-y-2"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00a884]/20 border border-[#00a884]/30">
            <div className="w-2 h-2 rounded-full bg-[#00a884] animate-pulse" />
            <span className="text-[#00a884] text-xs font-medium">12 Unread Messages</span>
          </div>
          <h3 className="text-white/95 text-xl font-semibold">You're behind on this chat</h3>
          <p className="text-white/60 text-sm max-w-[280px] mx-auto">Let AI summarize everything you missed in seconds</p>
        </motion.div>

        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="group relative w-full rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#00a884] to-[#008069] group-hover:from-[#00c49e] group-hover:to-[#00a884] transition-all duration-300" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          <div className="relative px-6 py-4 flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 text-white" strokeWidth={2} />
            <span className="text-white font-semibold">Summarize Now</span>
          </div>
        </motion.button>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="pt-4 border-t border-white/5"
      >
        <p className="text-white/40 text-xs text-center">Powered by AI • Instant summaries</p>
      </motion.div>
    </motion.div>
  );
}

// Voice Notes Panel
function VoiceNotesPanel({ onBack, onClose }: { onBack: () => void; onClose: () => void }) {
  return (
    <motion.div
      className="relative h-full flex flex-col p-6"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group">
            <ChevronLeft className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0ea5e9]/30 to-[#0284c7]/30 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <Mic className="w-5 h-5 text-white drop-shadow-[0_0_8px_rgba(14,165,233,0.8)]" strokeWidth={2} />
          </div>
          <h2 className="text-white/90 font-semibold text-lg tracking-tight">Voice Notes</h2>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group">
          <X className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <motion.div
            className="absolute -inset-4 rounded-full bg-gradient-to-br from-[#0ea5e9]/30 to-[#0284c7]/30 blur-2xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
            }}
          />
          <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0ea5e9]/30 to-[#0284c7]/30 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <Mic className="w-10 h-10 text-[#0ea5e9]" strokeWidth={2} />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center space-y-2"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0ea5e9]/20 border border-[#0ea5e9]/30">
            <motion.div
              className="flex items-center gap-1"
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            >
              <div className="w-1 h-2 bg-[#0ea5e9] rounded-full" />
              <div className="w-1 h-3 bg-[#0ea5e9] rounded-full" />
              <div className="w-1 h-4 bg-[#0ea5e9] rounded-full" />
              <div className="w-1 h-3 bg-[#0ea5e9] rounded-full" />
              <div className="w-1 h-2 bg-[#0ea5e9] rounded-full" />
            </motion.div>
            <span className="text-[#0ea5e9] text-xs font-medium">3 Voice Notes</span>
          </div>
          <h3 className="text-white/95 text-xl font-semibold">Audio messages detected</h3>
          <p className="text-white/60 text-sm max-w-[280px] mx-auto">Transcribe and summarize voice notes instantly</p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full space-y-3"
        >
          <button className="w-full group relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] group-hover:from-[#38bdf8] group-hover:to-[#0ea5e9] transition-all duration-300" />
            <div className="relative px-6 py-3.5 flex items-center justify-center gap-2">
              <span className="text-white font-semibold text-sm">Transcribe All</span>
            </div>
          </button>
          <button className="w-full group relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl group-hover:from-white/15 group-hover:to-white/8 transition-all duration-300" />
            <div className="absolute inset-0 rounded-2xl border border-white/10" />
            <div className="relative px-6 py-3.5 flex items-center justify-center gap-2">
              <span className="text-white/90 font-semibold text-sm">Summarize Key Points</span>
            </div>
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="pt-4 border-t border-white/5"
      >
        <p className="text-white/40 text-xs text-center">Powered by AI • Speech-to-text</p>
      </motion.div>
    </motion.div>
  );
}

// Writing Assistant Panel
function WritingAssistantPanel({ onBack, onClose }: { onBack: () => void; onClose: () => void }) {
  return (
    <motion.div
      className="relative h-full flex flex-col p-6"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group">
            <ChevronLeft className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8b5cf6]/30 to-[#6d28d9]/30 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <Edit3 className="w-5 h-5 text-white drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]" strokeWidth={2} />
          </div>
          <h2 className="text-white/90 font-semibold text-lg tracking-tight">Writing Assistant</h2>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group">
          <X className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
        </button>
      </div>

      <div className="flex-1 flex flex-col space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl" />
          <div className="absolute inset-0 rounded-2xl border border-white/10" />
          <div className="relative p-4">
            <p className="text-white/70 text-sm italic leading-relaxed">
              "Hey, just wanted to check in and see how things are going..."
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          {['Professional', 'Friendly', 'Casual', 'Formal'].map((tone, index) => (
            <button key={tone} className="w-full group relative rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl group-hover:from-[#8b5cf6]/20 group-hover:to-[#6d28d9]/10 transition-all duration-300" />
              <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-[#8b5cf6]/30 transition-colors" />
              <div className="relative px-4 py-3 flex items-center justify-between">
                <span className="text-white/90 font-medium text-sm">{tone} Tone</span>
                <ChevronLeft className="w-4 h-4 text-white/40 rotate-180 group-hover:text-white/60 group-hover:translate-x-0.5 transition-all" strokeWidth={2} />
              </div>
            </button>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="pt-4 border-t border-white/5"
      >
        <p className="text-white/40 text-xs text-center">Powered by AI • Smart composition</p>
      </motion.div>
    </motion.div>
  );
}

// Sentiment Panel
function SentimentPanel({ onBack, onClose }: { onBack: () => void; onClose: () => void }) {
  return (
    <motion.div
      className="relative h-full flex flex-col p-6"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group">
            <ChevronLeft className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f97316]/30 to-[#ea580c]/30 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <Heart className="w-5 h-5 text-white drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]" strokeWidth={2} />
          </div>
          <h2 className="text-white/90 font-semibold text-lg tracking-tight">Emotional Analysis</h2>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group">
          <X className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <motion.div
            className="absolute -inset-4 rounded-full bg-gradient-to-br from-[#f97316]/30 to-[#ea580c]/30 blur-2xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
            }}
          />
          <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#f97316]/30 to-[#ea580c]/30 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <Heart className="w-10 h-10 text-[#f97316]" strokeWidth={2} />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center space-y-2"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f97316]/20 border border-[#f97316]/30">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            >
              <Heart className="w-3 h-3 text-[#f97316] fill-[#f97316]" strokeWidth={2} />
            </motion.div>
            <span className="text-[#f97316] text-xs font-medium">Positive Mood Detected</span>
          </div>
          <h3 className="text-white/95 text-xl font-semibold">They seem happy!</h3>
          <p className="text-white/60 text-sm max-w-[280px] mx-auto">This conversation has a cheerful and enthusiastic tone</p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="w-full space-y-3"
        >
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl" />
            <div className="absolute inset-0 rounded-2xl border border-white/10" />
            <div className="relative p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/70">Happiness</span>
                <span className="text-[#f97316] font-semibold">85%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#f97316] to-[#ea580c] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: '85%' }}
                  transition={{ delay: 0.6, duration: 1 }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="pt-4 border-t border-white/5"
      >
        <p className="text-white/40 text-xs text-center">Powered by AI • Sentiment analysis</p>
      </motion.div>
    </motion.div>
  );
}

// Document Panel
function DocumentPanel({ onBack, onClose }: { onBack: () => void; onClose: () => void }) {
  return (
    <motion.div
      className="relative h-full flex flex-col p-6"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group">
            <ChevronLeft className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0ea5e9]/30 to-[#0284c7]/30 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <FileText className="w-5 h-5 text-white drop-shadow-[0_0_8px_rgba(14,165,233,0.8)]" strokeWidth={2} />
          </div>
          <h2 className="text-white/90 font-semibold text-lg tracking-tight">Document Assistant</h2>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group">
          <X className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
        </button>
      </div>

      <div className="flex-1 flex flex-col space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5e9]/10 to-[#0284c7]/5" />
          <div className="absolute inset-0 rounded-2xl border border-[#0ea5e9]/20" />
          <div className="relative p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0ea5e9]/30 to-[#0284c7]/30 flex items-center justify-center">
                <FileText className="w-6 h-6 text-[#0ea5e9]" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <h3 className="text-white/90 font-medium text-sm">Project_Proposal.pdf</h3>
                <p className="text-white/50 text-xs mt-0.5">2.4 MB • 18 pages</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          {[
            { label: 'Summarize Document', icon: '📄' },
            { label: 'Extract Key Points', icon: '✨' },
            { label: 'Ask Questions', icon: '💬' },
          ].map((action, index) => (
            <button key={action.label} className="w-full group relative rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#0ea5e9]/20 to-[#0284c7]/10 backdrop-blur-xl group-hover:from-[#0ea5e9]/30 group-hover:to-[#0284c7]/20 transition-all duration-300" />
              <div className="absolute inset-0 rounded-2xl border border-[#0ea5e9]/20 group-hover:border-[#0ea5e9]/40 transition-colors" />
              <div className="relative px-4 py-3.5 flex items-center gap-3">
                <span className="text-xl">{action.icon}</span>
                <span className="text-white/90 font-medium text-sm flex-1 text-left">{action.label}</span>
                <ChevronLeft className="w-4 h-4 text-white/40 rotate-180 group-hover:text-white/60 group-hover:translate-x-0.5 transition-all" strokeWidth={2} />
              </div>
            </button>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="pt-4 border-t border-white/5"
      >
        <p className="text-white/40 text-xs text-center">Powered by AI • Document intelligence</p>
      </motion.div>
    </motion.div>
  );
}

// Fake News Panel
function FakeNewsPanel({ onBack, onClose }: { onBack: () => void; onClose: () => void }) {
  return (
    <motion.div
      className="relative h-full flex flex-col p-6"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group">
            <ChevronLeft className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ef4444]/30 to-[#dc2626]/30 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <ShieldAlert className="w-5 h-5 text-white drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" strokeWidth={2} />
          </div>
          <h2 className="text-white/90 font-semibold text-lg tracking-tight">Misinformation Alert</h2>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group">
          <X className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <motion.div
            className="absolute -inset-4 rounded-full bg-gradient-to-br from-[#ef4444]/30 to-[#dc2626]/30 blur-2xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
            }}
          />
          <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#ef4444]/30 to-[#dc2626]/30 backdrop-blur-xl border border-[#ef4444]/40 flex items-center justify-center">
            <ShieldAlert className="w-10 h-10 text-[#ef4444]" strokeWidth={2} />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center space-y-2"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ef4444]/20 border border-[#ef4444]/30">
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <span className="text-[#ef4444] text-xs font-bold">⚠</span>
            </motion.div>
            <span className="text-[#ef4444] text-xs font-medium">Forwarded Message</span>
          </div>
          <h3 className="text-white/95 text-xl font-semibold">This may contain false info</h3>
          <p className="text-white/60 text-sm max-w-[280px] mx-auto">AI detected potential misinformation</p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl" />
          <div className="absolute inset-0 rounded-2xl border border-white/10" />
          <div className="relative p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-white/90 font-medium text-sm">Trust Indicator</span>
              <span className="text-[#ef4444] text-lg font-semibold">32%</span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#ef4444] to-[#dc2626] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '32%' }}
                transition={{ delay: 0.6, duration: 1 }}
              />
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#ef4444] font-medium">Low Trust</span>
              <span className="text-white/40">High Trust</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full space-y-2"
        >
          <button className="w-full group relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00a884]/20 to-[#008069]/20 backdrop-blur-xl group-hover:from-[#00a884]/30 group-hover:to-[#008069]/30 transition-all duration-300" />
            <div className="absolute inset-0 rounded-2xl border border-[#00a884]/30" />
            <div className="relative px-4 py-3 text-center">
              <span className="text-white/90 font-medium text-sm">Verify Source</span>
            </div>
          </button>
          <button className="w-full group relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl group-hover:from-white/15 group-hover:to-white/8 transition-all duration-300" />
            <div className="absolute inset-0 rounded-2xl border border-white/10" />
            <div className="relative px-4 py-3 text-center">
              <span className="text-white/80 font-medium text-sm">Show Evidence</span>
            </div>
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="pt-4 border-t border-white/5"
      >
        <p className="text-white/40 text-xs text-center">Powered by AI • Fact-checking enabled</p>
      </motion.div>
    </motion.div>
  );
}

// Settings Panel
function SettingsPanel({ onBack, onClose }: { onBack: () => void; onClose: () => void }) {
  return (
    <motion.div
      className="relative h-full flex flex-col p-6"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group">
            <ChevronLeft className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6b7280]/30 to-[#4b5563]/30 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <Settings className="w-5 h-5 text-white drop-shadow-[0_0_8px_rgba(107,114,128,0.8)]" strokeWidth={2} />
          </div>
          <h2 className="text-white/90 font-semibold text-lg tracking-tight">AI Settings</h2>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-200 group">
          <X className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3">
        {[
          { label: 'Auto Summarize', sublabel: 'Unread chats', color: 'from-[#00a884] to-[#008069]', active: true },
          { label: 'Auto Detect', sublabel: 'Voice notes', color: 'from-[#0ea5e9] to-[#0284c7]', active: true },
          { label: 'Auto Translate', sublabel: 'Messages', color: 'from-[#00a884] to-[#008069]', active: false },
          { label: 'Emotion Detection', sublabel: 'Analyze sentiment', color: 'from-[#f97316] to-[#ea580c]', active: true },
          { label: 'Fake News Alerts', sublabel: 'Misinformation', color: 'from-[#ef4444] to-[#dc2626]', active: true },
        ].map((setting, index) => (
          <motion.div
            key={setting.label}
            className="relative rounded-2xl overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.05 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl" />
            <div className="absolute inset-0 rounded-2xl border border-white/10" />
            <div className="relative px-4 py-3.5 flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-white/90 font-medium text-sm">{setting.label}</h3>
                <p className="text-white/50 text-xs mt-0.5">{setting.sublabel}</p>
              </div>
              <button className={`relative w-11 h-6 rounded-full transition-all duration-300 ${setting.active ? `bg-gradient-to-r ${setting.color} shadow-[0_0_20px_rgba(0,168,132,0.4)]` : 'bg-white/10'}`}>
                <motion.div
                  className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-lg`}
                  animate={{
                    left: setting.active ? '22px' : '2px',
                  }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="pt-4 border-t border-white/5"
      >
        <p className="text-white/40 text-xs text-center">Powered by AI • Customize experience</p>
      </motion.div>
    </motion.div>
  );
}
