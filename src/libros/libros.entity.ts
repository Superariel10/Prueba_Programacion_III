import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('libro')
export class Libro {
  @PrimaryGeneratedColumn('uuid')
  id_PK: string;

  @Column({ unique: true })
  isbn: string;

  @Column()
  titulo: string;

  @Column()
  autor: string;

  @Column()
  editorial: string;

  @Column()
  anio_publicacion: Date;

  @Column()
  categoria: string;

  @Column()
  num_paginas: number;

  @Column()
  ubicacion: string;

  @Column()
  estado: string;

  @Column()
  copias_disponibles: number;
}
