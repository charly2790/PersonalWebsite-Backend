import { Test, TestingModule } from '@nestjs/testing';
import { CvController } from './cv.controller';
import { CvService } from './cv.service';
import { Language } from './enums/language.enum';

describe('CvController', () => {
  let controller: CvController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CvController],
      providers: [CvService],
    }).compile();

    await module.init();
    controller = module.get<CvController>(CvController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getFullCv', () => {
    it('should return the full CV in Spanish by default', () => {
      const result = controller.getFullCv({ lang: Language.ES });
      expect(result).toBeDefined();
      expect(result.personalInfo.title).toBe('Desarrollador Fullstack SSr');
    });

    it('should return the full CV in English', () => {
      const result = controller.getFullCv({ lang: Language.EN });
      expect(result.personalInfo.title).toBe('Semi-Senior Fullstack Developer');
    });
  });

  describe('getPersonalInfo', () => {
    it('should return personal info in Spanish', () => {
      const result = controller.getPersonalInfo({ lang: Language.ES });
      expect(result.name).toBe('Carlos Barrionuevo');
      expect(result.profile).toContain('Ingeniero en Informática');
    });

    it('should return personal info in English', () => {
      const result = controller.getPersonalInfo({ lang: Language.EN });
      expect(result.profile).toContain('Computer Engineer');
    });
  });

  describe('getWorkExperience', () => {
    it('should return work experience array', () => {
      const result = controller.getWorkExperience({ lang: Language.ES });
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('getEducation', () => {
    it('should return education data', () => {
      const result = controller.getEducation({ lang: Language.ES });
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('getCourses', () => {
    it('should return courses array', () => {
      const result = controller.getCourses({ lang: Language.ES });
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe('getTechnicalSkills', () => {
    it('should return technical skills', () => {
      const result = controller.getTechnicalSkills({ lang: Language.ES });
      expect(result.frontend).toBeDefined();
      expect(result.backend).toBeDefined();
    });
  });

  describe('getFeaturedProjects', () => {
    it('should return featured projects', () => {
      const result = controller.getFeaturedProjects({ lang: Language.ES });
      expect(result.length).toBeGreaterThan(0);
      expect(result[0].name).toBe('RT Manager');
    });
  });
});
