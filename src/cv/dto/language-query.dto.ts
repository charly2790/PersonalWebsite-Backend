import { IsEnum, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Language } from '../enums/language.enum';

export class LanguageQueryDto {
  @ApiPropertyOptional({
    enum: Language,
    default: Language.ES,
    description: 'Response language (es = Spanish, en = English). Defaults to Spanish.',
  })
  @IsOptional()
  @IsEnum(Language)
  lang?: Language = Language.ES;
}
