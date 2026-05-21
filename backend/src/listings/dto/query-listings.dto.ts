import { EnglishLevel, ListingCategory } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  Max,
  Min,
} from 'class-validator';

export class QueryListingsDto {
  @IsOptional()
  @IsEnum(EnglishLevel)
  level?: EnglishLevel;

  @IsOptional()
  @IsEnum(ListingCategory)
  category?: ListingCategory;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  minPriceRubles?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100000)
  maxPriceRubles?: number;
}
