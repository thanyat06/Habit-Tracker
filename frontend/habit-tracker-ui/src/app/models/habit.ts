export interface Habit {
  id: number;
  name: string;
  description: string;
  category: string;
  dailyGoal: number;
  unit: string;
  createdAt: string;
  isActive: boolean;
}

export interface CreateHabit {
  name: string;
  description: string;
  category: string;
  dailyGoal: number;
  unit: string;
}

export interface UpdateHabit extends CreateHabit {
}