import { Module } from '@nestjs/common';
import { TriageController } from '../routes/triage';
import { SpecialistRankingService } from '../services/specialistRankingService';

@Module({
  controllers: [TriageController],
  providers: [SpecialistRankingService],
})
export class TriageModule {}