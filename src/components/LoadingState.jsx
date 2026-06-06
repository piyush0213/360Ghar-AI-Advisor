import { motion } from 'framer-motion';

export default function LoadingState({ phase }) {
  const messages = {
    parsing: 'AI is understanding your requirements...',
    searching: 'Finding the best matches for you...',
    clarifying: 'AI is refining your search...',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="container-app py-16"
    >
      <div className="flex flex-col items-center justify-center text-center">
        {/* Animated rings */}
        <div className="relative w-20 h-20 mb-8">
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-emerald-200"
            animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-emerald-300"
            animate={{ scale: [1, 1.2, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-200">
              <span className="text-white text-xl">🧠</span>
            </div>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {messages[phase] || 'Processing...'}
        </h3>

        {/* Progress steps */}
        <div className="flex items-center gap-3 mt-4">
          {['Parse', 'Match', 'Rank'].map((step, i) => {
            const stepMap = { parsing: 0, searching: 1, done: 2 };
            const currentStep = stepMap[phase] ?? 0;
            const isActive = i === currentStep;
            const isDone = i < currentStep;

            return (
              <div key={step} className="flex items-center gap-3">
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isDone ? 'bg-emerald-100 text-emerald-700' :
                  isActive ? 'bg-emerald-600 text-white animate-pulse' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  {isDone ? '✓' : i + 1}. {step}
                </div>
                {i < 2 && <div className={`w-6 h-0.5 ${isDone ? 'bg-emerald-300' : 'bg-gray-200'}`} />}
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
