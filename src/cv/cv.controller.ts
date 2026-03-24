import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CvService } from './cv.service';
import { LanguageQueryDto } from './dto/language-query.dto';
import {
  CvResponseDto,
  PersonalInfoDto,
  WorkExperienceDto,
  EducationDto,
  CourseDto,
  TechnicalSkillsDto,
  FeaturedProjectDto,
} from './dto/cv-response.dto';
import {
  CvData,
  PersonalInfo,
  WorkExperience,
  Education,
  Course,
  TechnicalSkills,
  FeaturedProject,
} from './interfaces/cv.interface';
import { Language } from './enums/language.enum';

@ApiTags('CV')
@Controller('cv')
export class CvController {
  constructor(private readonly cvService: CvService) {}

  @Get()
  @ApiOperation({ summary: 'Get full CV data' })
  @ApiResponse({ status: 200, description: 'Full CV data', type: CvResponseDto })
  getFullCv(@Query() query: LanguageQueryDto): CvData {
    return this.cvService.getFullCv(query.lang ?? Language.ES);
  }

  @Get('personal-info')
  @ApiOperation({ summary: 'Get personal information' })
  @ApiResponse({ status: 200, description: 'Personal information', type: PersonalInfoDto })
  getPersonalInfo(@Query() query: LanguageQueryDto): PersonalInfo {
    return this.cvService.getPersonalInfo(query.lang ?? Language.ES);
  }

  @Get('experience')
  @ApiOperation({ summary: 'Get work experience' })
  @ApiResponse({ status: 200, description: 'Work experience list', type: [WorkExperienceDto] })
  getWorkExperience(@Query() query: LanguageQueryDto): WorkExperience[] {
    return this.cvService.getWorkExperience(query.lang ?? Language.ES);
  }

  @Get('education')
  @ApiOperation({ summary: 'Get education background' })
  @ApiResponse({ status: 200, description: 'Education list', type: [EducationDto] })
  getEducation(@Query() query: LanguageQueryDto): Education[] {
    return this.cvService.getEducation(query.lang ?? Language.ES);
  }

  @Get('courses')
  @ApiOperation({ summary: 'Get courses and certifications' })
  @ApiResponse({ status: 200, description: 'Courses list', type: [CourseDto] })
  getCourses(@Query() query: LanguageQueryDto): Course[] {
    return this.cvService.getCourses(query.lang ?? Language.ES);
  }

  @Get('skills')
  @ApiOperation({ summary: 'Get technical skills' })
  @ApiResponse({ status: 200, description: 'Technical skills', type: TechnicalSkillsDto })
  getTechnicalSkills(@Query() query: LanguageQueryDto): TechnicalSkills {
    return this.cvService.getTechnicalSkills(query.lang ?? Language.ES);
  }

  @Get('projects')
  @ApiOperation({ summary: 'Get featured projects' })
  @ApiResponse({ status: 200, description: 'Featured projects list', type: [FeaturedProjectDto] })
  getFeaturedProjects(@Query() query: LanguageQueryDto): FeaturedProject[] {
    return this.cvService.getFeaturedProjects(query.lang ?? Language.ES);
  }
}
