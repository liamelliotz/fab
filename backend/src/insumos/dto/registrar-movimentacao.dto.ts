import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsISO8601,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import {
  MotivoMovimentacao,
  TipoMovimentacao,
} from '../../common/enums/index.js';
import { aparar, QUANTIDADE_MAXIMA } from './criar-insumo.dto.js';

/** Corpo do POST /insumos/:id/movimentacoes. O responsável vem do token, nunca daqui. */
export class RegistrarMovimentacaoDto {
  @ApiProperty({ enum: TipoMovimentacao })
  @IsEnum(TipoMovimentacao, { message: 'tipo inválido.' })
  tipo!: TipoMovimentacao;

  @ApiProperty({ example: 1.5 })
  @IsNumber(
    { allowNaN: false, allowInfinity: false, maxDecimalPlaces: 3 },
    {
      message: 'quantidade deve ser um número com no máximo 3 casas decimais.',
    },
  )
  @Min(0.001, { message: 'quantidade deve ser maior que zero.' })
  @Max(QUANTIDADE_MAXIMA, { message: 'quantidade é grande demais.' })
  quantidade!: number;

  @ApiProperty({ enum: MotivoMovimentacao })
  @IsEnum(MotivoMovimentacao, { message: 'motivo inválido.' })
  motivo!: MotivoMovimentacao;

  @ApiPropertyOptional({ maxLength: 500 })
  @IsOptional()
  @Transform(aparar)
  @IsString({ message: 'observacao deve ser um texto.' })
  @MaxLength(500, { message: 'observacao deve ter no máximo 500 caracteres.' })
  observacao?: string;

  @ApiPropertyOptional({ description: 'Só em saída. Usuário ativo.' })
  @IsOptional()
  @IsString({ message: 'destinatarioId deve ser um texto.' })
  @IsNotEmpty({ message: 'destinatarioId não pode ser vazio.' })
  destinatarioId?: string;

  @ApiPropertyOptional({ example: '2027-03-31', description: 'Só em entrada.' })
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'validadeLote deve estar no formato AAAA-MM-DD.',
  })
  validadeLote?: string;

  @ApiPropertyOptional({ example: '2026-11-21T13:00:00.000Z' })
  @IsOptional()
  @IsISO8601(
    { strict: true },
    { message: 'ocorridaEm deve ser uma data ISO 8601.' },
  )
  ocorridaEm?: string;
}