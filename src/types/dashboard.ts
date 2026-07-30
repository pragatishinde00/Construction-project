export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  email: string;
  tasksCount: number;
}

export interface ConstructionPhase {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: 'pending' | 'in-progress' | 'completed';
  progress: number; // 0 - 100
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignee: string; // TeamMember name or ID
  dueDate: string;
  estimatedHours: number;
  actualHours: number;
  projectId: string;
  dependencies: string[];
  tags: string[];
  createdAt: string;
  completedAt?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'active' | 'completed' | 'on-hold';
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
  progress: number; // 0 - 100
  team: TeamMember[];
  tasks: Task[];
  phases: ConstructionPhase[];
  location: string;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityFeedItem {
  id: string;
  title: string;
  time: string;
  type: 'task' | 'milestone' | 'budget' | 'ai';
  user: string;
}
