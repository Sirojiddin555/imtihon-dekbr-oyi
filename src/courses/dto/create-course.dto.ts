import { IsIn, IsInt, IsString, Max, Min, MinLength } from 'class-validator';
import type { CourseLevel } from '../course.interface.js';

export class CreateCourseDto {
  @IsString()
  @MinLength(5)
  title: string;

  @IsString()
  @MinLength(3)
  teacher: string;

  @IsIn(['beginner', 'intermediate', 'advanced'])
  level: CourseLevel;

  @IsInt()
  @Min(1)
  @Max(30)
  seats: number;
}
