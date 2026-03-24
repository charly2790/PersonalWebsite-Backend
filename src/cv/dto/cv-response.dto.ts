import { ApiProperty } from '@nestjs/swagger';

export class PersonalInfoDto {
  @ApiProperty({ example: 'Carlos Barrionuevo' })
  name!: string;

  @ApiProperty({ example: 'Semi-Senior Fullstack Developer' })
  title!: string;

  @ApiProperty({ example: '1153134155' })
  phone!: string;

  @ApiProperty({ example: 'carlosba90@gmail.com' })
  email!: string;

  @ApiProperty({ example: 'CABA, Argentina (Paternal)' })
  location!: string;

  @ApiProperty({ example: ['Spanish (Native)', 'English Intermediate (B1)'] })
  languages!: string[];

  @ApiProperty({
    example: 'Computer Engineer with a solid technical background...',
  })
  profile!: string;
}

export class WorkExperienceDto {
  @ApiProperty({ example: 'Ashinova' })
  company!: string;

  @ApiProperty({ example: 'Semi-Senior Fullstack Developer' })
  role!: string;

  @ApiProperty({ example: 'March 2023 – Present' })
  period!: string;

  @ApiProperty({ example: 'Key role within an agile development team...' })
  description!: string;

  @ApiProperty({ type: [String] })
  highlights!: string[];

  @ApiProperty({ example: ['Javascript', 'React', 'Node.js (Express)'] })
  stack!: string[];
}

export class EducationDto {
  @ApiProperty({ example: 'Computer Engineer' })
  degree!: string;

  @ApiProperty({ example: 'Universidad de Morón' })
  institution!: string;

  @ApiProperty({ example: '2010 – 2021' })
  period!: string;

  @ApiProperty({
    example:
      'Emotion recognition through facial expressions using logistic regression.',
  })
  thesis!: string;
}

export class CourseDto {
  @ApiProperty({ example: 'Design Patterns (TS)' })
  name!: string;

  @ApiProperty({ example: 'DevTalles' })
  institution!: string;

  @ApiProperty({ example: 2025 })
  year!: number;
}

export class TechnicalSkillsDto {
  @ApiProperty({ example: ['React', 'JavaScript', 'HTML', 'CSS'] })
  frontend!: string[];

  @ApiProperty({ example: ['Node.js (Express)', 'Docker', 'NestJS'] })
  backend!: string[];

  @ApiProperty({ example: ['AWS (S3, Lambda, SQS, Route 53)', 'Git/GitHub'] })
  cloudDevops!: string[];

  @ApiProperty({ example: ['PostgreSQL', 'MongoDB', 'Redis'] })
  databases!: string[];
}

export class FeaturedProjectDto {
  @ApiProperty({ example: 'RT Manager' })
  name!: string;

  @ApiProperty({ example: 'Running Teams management application.' })
  description!: string;

  @ApiProperty({ example: 'https://rtmanager.site/' })
  url!: string;

  @ApiProperty({ type: [String] })
  achievements!: string[];

  @ApiProperty({
    example: ['React (Material UI 5)', 'Node/Express', 'PostgreSQL'],
  })
  stack!: string[];
}

export class CvResponseDto {
  @ApiProperty({ type: PersonalInfoDto })
  personalInfo!: PersonalInfoDto;

  @ApiProperty({ type: [WorkExperienceDto] })
  workExperience!: WorkExperienceDto[];

  @ApiProperty({ type: [EducationDto] })
  education!: EducationDto[];

  @ApiProperty({ type: [CourseDto] })
  courses!: CourseDto[];

  @ApiProperty({ type: TechnicalSkillsDto })
  technicalSkills!: TechnicalSkillsDto;

  @ApiProperty({ type: [FeaturedProjectDto] })
  featuredProjects!: FeaturedProjectDto[];
}
