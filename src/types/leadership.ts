import React from 'react';

export type SkillCategory = 'Personal' | 'Interpersonal' | 'Strategic' | 'Organizational';

export interface LeadershipModule {
  id: number;
  title: string;
  category: SkillCategory;
  description: string;
  explanation: string;
  caseStudy: {
    title: string;
    description: string;
    outcome: string;
  };
  keyTakeaways: string[];
  actionPlan: string[];
  imageUrl?: string;
}