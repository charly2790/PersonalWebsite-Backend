import { Injectable, OnModuleInit } from '@nestjs/common';
import { Language } from './enums/language.enum';
import {
  CvData,
  PersonalInfo,
  WorkExperience,
  Education,
  Course,
  TechnicalSkills,
  FeaturedProject,
} from './interfaces/cv.interface';

import * as cvEs from '../data/cv.es.json';
import * as cvEn from '../data/cv.en.json';

@Injectable()
export class CvService implements OnModuleInit {
  private cvDataMap!: Record<Language, CvData>;

  onModuleInit(): void {
    this.cvDataMap = {
      [Language.ES]: cvEs as CvData,
      [Language.EN]: cvEn as CvData,
    };
  }

  getFullCv(lang: Language = Language.ES): CvData {
    return this.cvDataMap[lang];
  }

  getPersonalInfo(lang: Language = Language.ES): PersonalInfo {
    return this.cvDataMap[lang].personalInfo;
  }

  getWorkExperience(lang: Language = Language.ES): WorkExperience[] {
    return this.cvDataMap[lang].workExperience;
  }

  getEducation(lang: Language = Language.ES): Education[] {
    return this.cvDataMap[lang].education;
  }

  getCourses(lang: Language = Language.ES): Course[] {
    return this.cvDataMap[lang].courses;
  }

  getTechnicalSkills(lang: Language = Language.ES): TechnicalSkills {
    return this.cvDataMap[lang].technicalSkills;
  }

  getFeaturedProjects(lang: Language = Language.ES): FeaturedProject[] {
    return this.cvDataMap[lang].featuredProjects;
  }
}
