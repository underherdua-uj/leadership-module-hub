export interface Lesson {
  title: string;
  explanation: string;
  keyConcepts: string[];
  realLifeApplication: string;
}

export interface Activity {
  title: string;
  instructions: string;
  objective: string;
}

export interface CaseStudy {
  title: string;
  situation: string;
  problem: string;
  discussionQuestions: string[];
}

export interface ModuleData {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  objective: string;
  icon: string;
  image: string;
  lessons: Lesson[];
  activities: Activity[];
  caseStudy: CaseStudy;
  reflectionQuestions: string[];
  learningOutcomes: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  impact: string;
  image?: string;
  date: string;
  location: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  university: string;
  quote: string;
  image: string;
}

export interface Partner {
  name: string;
  logo: string;
  type: string;
}

export interface ApplicationForm {
  name: string;
  department: string;
  motivation: string;
}