import { IsOptional } from 'class-validator';

export class TodoQueryDto {
  @IsOptional()
  status?: string;

  @IsOptional()
  search?: string;

  @IsOptional()
  sortBy?: string;

  @IsOptional()
  order?: 'ASC' | 'DESC';

  @IsOptional()
  page?: number;

  @IsOptional()
  limit?: number;
}
