export const projectStatuses = [
  "Propuesta",
  "En marcha",
  "Completado",
] as const;
export type ProjectStatus = (typeof projectStatuses)[number];
export interface Milestone {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
}
export interface StayOption {
  id: string;
  title: string;
  roomType: "private" | "shared";
  pricePerNightCents: number;
  nights: number;
  totalCents: number;
  description: string;
}
export interface FinancingOption {
  percent: 50 | 70;
  label: string;
  description: string;
}
export interface ToolItem {
  name: string;
  availability: "mas" | "needed" | "optional";
  note?: string;
}
export interface PhysicalParticipation {
  requiresStay: boolean;
  summary: string;
  stayOptions: StayOption[];
  financingOptions: FinancingOption[];
  ownLaundryOption: boolean;
  tools: ToolItem[];
  materialsNote: string;
}
export interface Team {
  slug: string;
  name: string;
  summary: string;
  purpose: string;
  icon: "book" | "sprout" | "calendar" | "hammer" | "leaf";
  image: string;
  tone: string;
  projectPalette: string[];
  objectives: string[];
  limits?: string;
  coordinator: string;
  members: string[];
  approval: boolean;
}
export interface CommunityProject {
  slug: string;
  title: string;
  summary: string;
  objective: string;
  image: string;
  visualColor?: string;
  teams: string[];
  status: ProjectStatus;
  date: string;
  responsible: string;
  resources: string;
  milestones: Milestone[];
  open: boolean;
  physical?: PhysicalParticipation;
}
export interface CommunityImprovement {
  slug: string;
  title: string;
  location: string;
  description: string;
  targetCents: number | null;
  coveredCents: number;
  status: "En preparación" | "En marcha" | "Completada" | "Por definir";
  icon: "thermometer" | "fridge" | "blinds" | "water";
}
export interface CommunityTask {
  id: string;
  title: string;
  description: string;
  project: string;
  milestoneId?: string;
  skills: string[];
  date: string;
  responsible: string;
  physical?: PhysicalParticipation;
}
export interface CommunityEvent {
  id: string;
  title: string;
  description: string;
  team: string;
  project?: string;
  proposalId?: string;
  dateRequestId?: string;
  start: string;
  end: string;
  location: string;
  source?: "fixture" | "proposal" | "milestone" | "physical-proposal" | "admin";
  approvalStatus?: "pending" | "accepted";
}
export interface CommunityDocument {
  id: string;
  title: string;
  description: string;
  team: string;
  project?: string;
  category: string;
  date: string;
  author: string;
  content: string;
}
