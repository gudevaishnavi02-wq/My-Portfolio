export type ApplicationStatus = 'WISHLIST' | 'APPLIED' | 'INTERVIEWING' | 'OFFER' | 'REJECTED';

export type UiTheme = 'obsidian' | 'cyberpunk' | 'forest' | 'retro';

export type JobType = 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERNSHIP';

export interface JobApplication {
  id: string;
  company: string;
  title: string;
  salary: number;
  status: ApplicationStatus;
  appliedDate: string;
  location: string;
  notes: string;
  jobType: JobType;
  interviewRounds: number;
  matchScore?: number; // Calculated by ATS Resume scanner
}

export interface JobOpening {
  id: string;
  company: string;
  title: string;
  salary: number;
  location: string;
  jobType: JobType;
  skills: string[];
  description: string;
  experienceLevel: 'Entry' | 'Mid' | 'Senior' | 'Lead';
}

export interface CodeTemplate {
  title: string;
  filename: string;
  language: string;
  description: string;
  code: string;
  keyHighlights: {
    title: string;
    description: string;
  }[];
}

export interface TerminalLog {
  text: string;
  type: 'info' | 'output' | 'input' | 'error' | 'success';
}

export interface InterviewQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
