import { IsString , IsNumber, IsDate} from 'class-validator';

export class CreateLibrosDto {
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
