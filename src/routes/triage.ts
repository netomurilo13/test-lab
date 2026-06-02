import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { SpecialistRankingService } from '../services/specialistRankingService';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('triage')
export class TriageController {
  constructor(private readonly specialistRankingService: SpecialistRankingService) {}

  @Post('specialist')
  @UseGuards(JwtAuthGuard)
  @Throttle(5, 60)
  async getSpecialists(@Body('diagnosis') diagnosis: string): Promise<string[]> {
    return this.specialistRankingService.rankSpecialists(diagnosis);
  }
}