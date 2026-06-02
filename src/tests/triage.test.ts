import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { TriageModule } from '../triage/triage.module';

describe('TriageController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [TriageModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/POST triage/specialist (with diabetes)', () => {
    return request(app.getHttpServer())
      .post('/triage/specialist')
      .send({ diagnosis: 'Patient has diabetes' })
      .expect(200)
      .expect(['Retina Specialist', 'Cardiologist', 'General Practitioner']);
  });

  it('/POST triage/specialist (without diabetes)', () => {
    return request(app.getHttpServer())
      .post('/triage/specialist')
      .send({ diagnosis: 'Patient has hypertension' })
      .expect(200)
      .expect(['General Practitioner', 'Retina Specialist', 'Cardiologist']);
  });

  afterAll(async () => {
    await app.close();
  });
});