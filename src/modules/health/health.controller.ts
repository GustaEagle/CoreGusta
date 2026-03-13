import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Health Check')
@Controller('v1/health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'API Status check' })
  check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'Squad 1 Core Engine & Auth',
    };
  }
}
