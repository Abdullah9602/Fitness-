import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, Sparkles, Loader2, RefreshCw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { generateWorkout } from '../services/aiService';

export default function AIWorkoutSection() {
  const [goal, setGoal] = useState('muscle');
  const [equipment, setEquipment] = useState('gym');
  const [fitnessLevel, setFitnessLevel] = useState('intermediate');
  const [loading, setLoading] = useState(false);
  const [workout, setWorkout] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setWorkout(null);
    try {
      const result = await generateWorkout(goal, equipment, fitnessLevel);
      setWorkout(result);
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-generator" className="py-24 bg-charcoal border-y border-white/5 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Form Side */}
          <div className="lg:w-1/3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mint/10 text-mint text-sm font-bold mb-6">
              <Sparkles className="w-4 h-4" />
              <span>AI POWERED</span>
            </div>
            <h2 className="text-4xl font-extrabold mb-6 leading-tight">
              Hyper-Custom <span className="text-mint">AI Workout</span> Generator
            </h2>
            <p className="text-white/60 mb-8">
              Why sell just a landing page when you can sell a tool? This built-in AI leverages Gemini 1.5 Pro to create elite routines in seconds.
            </p>

            <div className="space-y-6 bg-white/5 p-8 rounded-3xl border border-white/10">
              <div>
                <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-white/40">Primary Goal</label>
                <select 
                  value={goal} 
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full bg-charcoal border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-mint transition-colors"
                >
                  <option value="muscle">Muscle Hypertrophy</option>
                  <option value="fat-loss">Fat Loss & Definition</option>
                  <option value="strength">Maximum Strength</option>
                  <option value="athleticism">Functional Athleticism</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-white/40">Equipment</label>
                <select 
                  value={equipment} 
                  onChange={(e) => setEquipment(e.target.value)}
                  className="w-full bg-charcoal border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-mint transition-colors"
                >
                  <option value="gym">Full Commercial Gym</option>
                  <option value="home-dumbbells">Home Gym (Dumbbells Only)</option>
                  <option value="bodyweight">Bodyweight Only</option>
                  <option value="travel">Bands & Travel Kit</option>
                </select>
              </div>

              <button 
                onClick={handleGenerate}
                disabled={loading}
                className="w-full mint-button flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Dumbbell className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    <span>Generate Elite Plan</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Output Side */}
          <div className="lg:w-2/3 w-full min-h-[400px] bg-white/[0.02] border border-white/10 rounded-[40px] p-8 md:p-12 relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-mint/5 blur-[100px] rounded-full -mr-32 -mt-32" />
            
            <AnimatePresence mode="wait">
              {!workout && !loading && (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center py-20"
                >
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                    <Sparkles className="w-10 h-10 text-white/20" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Ready to optimize?</h3>
                  <p className="text-white/40 max-w-xs mx-auto">
                    Configure your parameters and click generate to see the AI in action.
                  </p>
                </motion.div>
              )}

              {loading && (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center py-20"
                >
                  <Loader2 className="w-12 h-12 text-mint animate-spin mb-6" />
                  <h3 className="text-xl font-bold mb-2">Architecting your routine...</h3>
                  <p className="text-white/40">Hyper-optimizing for ${goal.replace('-', ' ')}</p>
                </motion.div>
              )}

              {workout && (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="prose prose-invert max-w-none prose-headings:text-mint prose-strong:text-mint prose-p:text-white/70"
                >
                  <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
                    <span className="text-xs font-bold tracking-widest text-white/30 uppercase">Generated Output</span>
                    <button 
                      onClick={handleGenerate}
                      className="text-mint hover:text-white transition-colors flex items-center gap-2 text-sm font-bold"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Redo
                    </button>
                  </div>
                  <div className="markdown-body">
                    <ReactMarkdown>{workout}</ReactMarkdown>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
