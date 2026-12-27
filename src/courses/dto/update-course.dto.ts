import { IsIn, IsString, MinLength, ValidateIf } from 'class-validator';
import type { CourseLevel } from '../course.interface.js';

export class UpdateCourseDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MinLength(5)
  title?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MinLength(3)
  teacher?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsIn(['beginner', 'intermediate', 'advanced'])
  level?: CourseLevel;
}
