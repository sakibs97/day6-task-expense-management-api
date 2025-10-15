import { Controller, Get, Query } from '@nestjs/common';

import { ResponsePayload } from '../common/payloads/response.payload';
import { ReportsService } from './reports.service';

@Controller('reports')
export class ReportsController {
  constructor(private readonly svc: ReportsService) {}

  @Get('summary')
  async summary(@Query('month') month: string) {
    if (!month) month = new Date().toISOString().slice(0, 7);
    const data = await this.svc.summaryForMonth(month);
    return new ResponsePayload(true, `Summary for ${month}`, data);
  }
}
