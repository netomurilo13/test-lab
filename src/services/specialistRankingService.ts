export class SpecialistRankingService {
  rankSpecialists(diagnosisText: string): string[] {
    const specialists = [
      { name: 'General Practitioner', specialty: 'general' },
      { name: 'Retina Specialist', specialty: 'retina' },
      { name: 'Cardiologist', specialty: 'cardiology' },
    ];

    if (diagnosisText.includes('diabetes')) {
      return specialists.sort((a, b) => {
        if (a.specialty === 'retina') return -1;
        if (b.specialty === 'retina') return 1;
        if (a.specialty === 'general') return 1;
        if (b.specialty === 'general') return -1;
        return 0;
      }).map(specialist => specialist.name);
    }

    return specialists.map(specialist => specialist.name);
  }
}