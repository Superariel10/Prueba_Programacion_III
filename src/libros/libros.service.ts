import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Libro } from './libros.entity';
import { CreateLibrosDto } from './dto/create-libros.dto';
import { UpdateLibrosDto } from './dto/update-libros.dto';

@Injectable()
export class LibrosService {
  constructor(
    @InjectRepository(Libro)
    private readonly librosRepository: Repository<Libro>,
  ) {}

  create(createLibrosDto: CreateLibrosDto) {
    const libro = this.librosRepository.create(createLibrosDto);
    return this.librosRepository.save(libro);
  }

  findAll() {
    return this.librosRepository.find();
  }

  findOne(id: string) {
    return this.librosRepository.findOne({ where: { id } });
  }

  async update(id: string, updateLibrosDto: UpdateLibrosDto) {
    const libro = await this.librosRepository.findOne({ where: { id } });
    if (!libro) return null;
    Object.assign(libro, updateLibrosDto);
    return this.librosRepository.save(libro);
  }

  async remove(id: string) {
    const libro = await this.librosRepository.findOne({ where: { id } });
    if (!libro) return null;
    return this.librosRepository.remove(libro);
  }
}
