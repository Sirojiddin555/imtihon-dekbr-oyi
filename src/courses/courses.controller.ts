import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import type { CourseLevel } from './course.interface.js';
import { CoursesService } from './courses.service.js';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { EnrollStudentDto } from './dto/enroll-student.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';
import { ManagerGuard } from './manager.guard.js';
import { ResponseInterceptor } from './response.interceptor.js';

@Controller('courses')
@UseInterceptors(ResponseInterceptor)
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Post()
  @UseGuards(ManagerGuard)
  create(@Body() dto: CreateCourseDto) {
    return this.coursesService.create(dto);
  }

  @Get()
  findAll(@Query('level') level?: CourseLevel) {
    return this.coursesService.findAll(level);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.coursesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCourseDto,
  ) {
    return this.coursesService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(ManagerGuard)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.coursesService.remove(id);
  }

  @Post(':id/students')
  enroll(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: EnrollStudentDto,
  ) {
    return this.coursesService.enroll(id, dto);
  }

  @Get(':id/seats')
  getSeats(@Param('id', ParseIntPipe) id: number) {
    return this.coursesService.getSeats(id);
  }
}
