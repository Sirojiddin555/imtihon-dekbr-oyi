export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Course {
  id: number;
  title: string;
  teacher: string;
  level: CourseLevel;
  seats: number;
  students: string[];
}
