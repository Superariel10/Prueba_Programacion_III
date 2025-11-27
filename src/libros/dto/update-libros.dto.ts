import { IsOptional, IsString, IsDate, IsNumber } from 'class-validator';

export class UpdateLibrosDto {
  @IsOptional()
  @IsString()
  id: string;
   
  @IsString()
  isbn: string;

  @IsString()
  titulo: string;

  @IsString()
  autor: string;

  @IsString()
  editorial: string;

  @IsDate()
  anio_publicacion: Date;

  @IsString()
  categoria: string;

  @IsNumber()
  num_paginas: number;

  @IsString()
  ubicacion: string;

  @IsString()
  estado: string;

  @IsNumber()
  copias_disponibles: number;
}