import { Test, TestingModule } from '@nestjs/testing';
import { CvService } from './cv.service';
import { Language } from './enums/language.enum';

describe('CvService', () => {
  let service: CvService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CvService],
    }).compile();

    service = module.get<CvService>(CvService);
    service.onModuleInit();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getFullCv', () => {
    it('should return full CV in Spanish by default', () => {
      const cv = service.getFullCv();
      expect(cv).toBeDefined();
      expect(cv.personalInfo).toBeDefined();
      expect(cv.personalInfo.title).toBe('Desarrollador Fullstack SSr');
    });

    it('should return full CV in English when lang=en', () => {
      const cv = service.getFullCv(Language.EN);
      expect(cv).toBeDefined();
      expect(cv.personalInfo.title).toBe('Semi-Senior Fullstack Developer');
    });

    it('should contain all CV sections', () => {
      const cv = service.getFullCv();
      expect(cv.personalInfo).toBeDefined();
      expect(cv.workExperience).toBeDefined();
      expect(cv.education).toBeDefined();
      expect(cv.courses).toBeDefined();
      expect(cv.technicalSkills).toBeDefined();
      expect(cv.featuredProjects).toBeDefined();
    });
  });

  describe('getPersonalInfo', () => {
    it('should return personal info with correct name', () => {
      const info = service.getPersonalInfo();
      expect(info.name).toBe('Carlos Barrionuevo');
      expect(info.email).toBe('carlosba90@gmail.com');
    });

    it('should return localized profile in English', () => {
      const info = service.getPersonalInfo(Language.EN);
      expect(info.profile).toContain('Computer Engineer');
    });

    it('should return localized profile in Spanish', () => {
      const info = service.getPersonalInfo(Language.ES);
      expect(info.profile).toContain('Ingeniero en Informática');
    });
  });

  describe('getWorkExperience', () => {
    it('should return an array of work experiences', () => {
      const experiences = service.getWorkExperience();
      expect(Array.isArray(experiences)).toBe(true);
      expect(experiences.length).toBeGreaterThan(0);
    });

    it('should have the correct first company', () => {
      const experiences = service.getWorkExperience();
      expect(experiences[0].company).toBe('Ashinova');
    });

    it('should return localized role in English', () => {
      const experiences = service.getWorkExperience(Language.EN);
      expect(experiences[0].role).toBe('Semi-Senior Fullstack Developer');
    });
  });

  describe('getEducation', () => {
    it('should return education data', () => {
      const education = service.getEducation();
      expect(education.length).toBeGreaterThan(0);
      expect(education[0].institution).toBe('Universidad de Morón');
    });

    it('should return localized degree in English', () => {
      const education = service.getEducation(Language.EN);
      expect(education[0].degree).toBe('Computer Engineer');
    });
  });

  describe('getCourses', () => {
    it('should return an array of courses', () => {
      const courses = service.getCourses();
      expect(Array.isArray(courses)).toBe(true);
      expect(courses.length).toBeGreaterThan(0);
    });
  });

  describe('getTechnicalSkills', () => {
    it('should return skills grouped by category', () => {
      const skills = service.getTechnicalSkills();
      expect(skills.frontend).toBeDefined();
      expect(skills.backend).toBeDefined();
      expect(skills.cloudDevops).toBeDefined();
      expect(skills.databases).toBeDefined();
    });

    it('should contain React in frontend skills', () => {
      const skills = service.getTechnicalSkills();
      expect(skills.frontend).toContain('React');
    });
  });

  describe('getFeaturedProjects', () => {
    it('should return featured projects', () => {
      const projects = service.getFeaturedProjects();
      expect(projects.length).toBeGreaterThan(0);
      expect(projects[0].name).toBe('RT Manager');
    });

    it('should return localized description in English', () => {
      const projects = service.getFeaturedProjects(Language.EN);
      expect(projects[0].description).toContain('Running Teams');
    });
  });

  describe('language consistency', () => {
    it('should have the same structure in both languages', () => {
      const cvEs = service.getFullCv(Language.ES);
      const cvEn = service.getFullCv(Language.EN);

      expect(Object.keys(cvEs)).toEqual(Object.keys(cvEn));
      expect(cvEs.workExperience.length).toBe(cvEn.workExperience.length);
      expect(cvEs.education.length).toBe(cvEn.education.length);
      expect(cvEs.courses.length).toBe(cvEn.courses.length);
      expect(cvEs.featuredProjects.length).toBe(cvEn.featuredProjects.length);
    });
  });
});
