import type { Course } from './course.interface.js';

export const courses: Course[] = [
  { id: 1, title: 'JavaScript amaliyoti', teacher: 'Sherzod Qodirov', level: 'beginner', seats: 10, students: ['Madina'] },
  { id: 2, title: 'NestJS asoslari', teacher: 'Umida Sobirova', level: 'intermediate', seats: 3, students: ['Ali', 'Vali'] },
  { id: 3, title: 'Arxitektura darslari', teacher: 'Aziz Karimov', level: 'advanced', seats: 5, students: [] },
];
