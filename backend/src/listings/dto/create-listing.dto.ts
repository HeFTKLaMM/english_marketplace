import {
  EnglishLevel,
  ListingCategory,
} from '@prisma/client';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreateListingDto {
  @IsString()
  @MinLength(3)
  @MaxLength(120)
  title: string;

  @IsString()
  @MinLength(20)
  @MaxLength(5000)
  description: string;

  @IsEnum(EnglishLevel)
  level: EnglishLevel;

  @IsEnum(ListingCategory)
  category: ListingCategory;

  /** Цена в рублях (целое число), на сервере сохраняется в копейках */
  @IsInt()
  @Min(1)
  @Max(100000)
  priceRubles: number;

  @IsOptional()
  @IsUrl()
  coverUrl?: string;

  @IsOptional()
  @IsUrl()
  previewUrl?: string;
}
