import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getInfo() {
    return {
      project: 'Course Management API',
      variant: 5,
      student: 'Sirojiddin Toshpolatov',
    };
  }
}
