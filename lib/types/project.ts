export type ProjectType = "本業" | "副業" | "個人開発";

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  period: string;
  role: string;
  phases: string[];
  teamSize: string;
  scale: string;
  impact: string;
  techStack: Record<string, string[]>;
  description: string;
  challenges: string[];
  solutions: string[];
  highlights: string[];
  imageUrl?: string;
  iconName?: string;
  /** 公開中のサービス URL（個人開発など） */
  publicUrl?: string;
}
