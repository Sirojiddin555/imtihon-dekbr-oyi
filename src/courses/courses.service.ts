import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Course, CourseLevel } from './course.interface.js';
import { courses } from './courses.data.js';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { EnrollStudentDto } from './dto/enroll-student.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';

@Injectable()
export class CoursesService {
  private readonly courses: Course[] = courses;
  private nextId = Math.max(0, ...this.courses.map((c) => c.id)) + 1;

  create(dto: CreateCourseDto): Course {
    const course: Course = { id: this.nextId++, ...dto, students: [] };
    this.courses.push(course);
    return course;
  }

  findAll(level?: CourseLevel): Course[] {
    if (!level) return this.courses;
    return this.courses.filter((c) => c.level === level);
  }

  findOne(id: number): Course {
    const course = this.courses.find((c) => c.id === id);
    if (!course) throw new NotFoundException('Kurs topilmadi');
    return course;
  }

  update(id: number, dto: UpdateCourseDto): Course {
    const course = this.findOne(id);
    // yuborilmagan (undefined) maydonlar eski qiymatni o'chirmasin
    if (dto.title !== undefined) course.title = dto.title;
    if (dto.teacher !== undefined) course.teacher = dto.teacher;
    if (dto.level !== undefined) course.level = dto.level;
    return course;
  }

  remove(id: number): Course {
    const course = this.findOne(id);
    this.courses.splice(this.courses.indexOf(course), 1);
    return course;
  }

  enroll(id: number, dto: EnrollStudentDto): Course {
    const course = this.findOne(id);
    if (course.students.includes(dto.name)) {
      throw new BadRequestException("Bu o'quvchi kursga allaqachon yozilgan");
    }
    if (course.students.length >= course.seats) {
      throw new BadRequestException("Bo'sh o'rin qolmagan");
    }
    course.students.push(dto.name);
    return course;
  }

  getSeats(id: number) {
    const { seats, students } = this.findOne(id);
    return { seats, enrolled: students.length, free: seats - students.length };
  }
}
