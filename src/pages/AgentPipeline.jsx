import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ETHeader from '../components/ETHeader';
import AgentStepCard from '../components/AgentStepCard';
import ImpactCardDisplay from '../components/ImpactCardDisplay';
import { PIPELINE_SCENARIOS } from '../lib/demoData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function AgentPipeline() {
  const [scenarioId, setScenarioId] = useState('fame3');
  const [isRunning, setIsRunning] = useState(false);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [showOutput, setShowOutput] = useState(false);
  const [showImpact, setShowImpact] = useState(false);

  const scenario = PIPELINE_SCENARIOS.find(s => s.id === scenarioId);
  const STEP_MS = 2000;

  const resetPipeline = useCallback(() => {
    setIsRunning(false);
    setCompletedSteps([]);
    setShowOutput(false);
    setShowImpact(false);
  }, []);

  useEffect(() => {
    resetPipeline();
  }, [scenarioId, resetPipeline]);

  const firePipeline = () => {
    setIsRunning(true);
    setCompletedSteps([]);
    setShowOutput(false);
    setShowImpact(false);

    scenario.agents.forEach((_, i) => {
      setTimeout(() => {
        setCompletedSteps(prev => [...prev, i]);
      }, (i + 1) * STEP_MS);
    });

    setTimeout(() => {
      setShowOutput(true);
    }, scenario.agents.length * STEP_MS + 800);

    setTimeout(() => {
      setShowImpact(true);
    }, scenario.agents.length * STEP_MS + 1600);
  };

  return (
    <div className="min-h-screen bg-background">
      <ETHeader showBack backTo="/" backLabel="Back to My ET" />
      <main className="max-w-2xl md:max-w-4xl lg:max-w-5xl xl:max-w-7xl mx-auto px-4 py-6 space-y-8">
        {/* Title */}
        <div>
          <h1 className="text-2xl font-display font-semibold">Agent pipeline — live demo</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Watch the four agents fire in sequence when breaking news hits a stock you hold.
          </p>
        </div>

        {/* Scenario selector */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Select a news trigger</p>
          <Select value={scenarioId} onValueChange={setScenarioId}>
            <SelectTrigger className="w-full bg-card">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PIPELINE_SCENARIOS.map(s => (
                <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Breaking news card */}
        <div className="bg-muted/50 rounded-xl border border-border p-4">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
            Breaking news · just published
          </p>
          <h3 className="text-sm font-semibold mb-1">{scenario.breakingTitle}</h3>
          <p className="text-xs text-muted-foreground">{scenario.breakingSource}</p>
          <div className="w-full h-px bg-primary mt-3" />
        </div>

        {/* Fire button */}
        <button
          onClick={firePipeline}
          disabled={isRunning}
          className="w-full bg-card border border-border rounded-xl py-3.5 text-sm font-semibold hover:bg-muted transition-colors disabled:opacity-50"
        >
          {isRunning ? 'Pipeline running...' : 'Fire agent pipeline →'}
        </button>

        {/* Agent pipeline steps */}
        {(isRunning || completedSteps.length > 0) && (
          <div className="space-y-3">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Agent Pipeline</p>
            <div className="space-y-3">
              {scenario.agents.map((agent, i) => (
                <AgentStepCard
                  key={`${scenarioId}-${i}`}
                  agent={agent}
                  index={i}
                  isAnimating={isRunning}
                  isComplete={completedSteps.includes(i)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Generated output */}
        <AnimatePresence>
          {showOutput && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Generated Output</p>
              <div className="bg-card rounded-xl border border-border p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-foreground font-bold text-xs">ET</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold">{scenario.output.headline}</h4>
                  <p className="text-xs text-muted-foreground">{scenario.output.subtitle}</p>
                </div>
                <span className="text-xs text-muted-foreground flex-shrink-0">now</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Impact card */}
        <AnimatePresence>
          {showImpact && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <ImpactCardDisplay card={scenario.impactCard} showFollowUp />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
