import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/architecture/HeroSection';
import SystemOverviewSection from '../components/architecture/SystemOverviewSection';
import WorkflowSection from '../components/architecture/WorkflowSection';
import AgentsSection from '../components/architecture/AgentsSection';
import DataFlowSection from '../components/architecture/DataFlowSection';
import ScoringSection from '../components/architecture/ScoringSection';
import TechStackSection from '../components/architecture/TechStackSection';

const Architecture = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-16 pb-16"
    >
      <HeroSection />
      <SystemOverviewSection />
      <WorkflowSection />
      <AgentsSection />
      <DataFlowSection />
      <ScoringSection />
      <TechStackSection />
    </motion.div>
  );
};

export default Architecture;
