import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Libro } from './user.entity';
import { CreateLibrosDto } from './dto/create-user.dto';
import { UpdateLibrosDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class LibrosService {
  constructor(
    @InjectRepository(Libro)
    private readonly libroRepository: Repository<Libro>,
  ) {}

  async create(createLibrosDto: CreateLibrosDto) {
    const hashedPassword = await bcrypt.hash(createLibrosDto.password, 10);
    const libro = this.libroRepository.create({
      ...createLibrosDto,
      password: hashedPassword,
    });
    return this.libroRepository.save(libro);
  }

  findAll() {
    return this.libroRepository.find();
  }

  findOne(id: string) {
    return this.libroRepository.findOne({ where: { id } });
  }

  async findByEmail(email: string) {
    return this.libroRepository.findOne({ where: { email } });
  }

  async update(id: string, updateLibrosDto: UpdateLibrosDto) {
    const user = await this.libroRepository.findOne({ where: { id } });
    if (!user) return null;

    if (updateLibrosDto.password) {
      updateLibrosDto.password = await bcrypt.hash(updateLibrosDto.password, 10);
    }

    Object.assign(user, updateLibrosDto);
    return this.libroRepository.save(user);
  }

  async remove(id: string) {
    const user = await this.libroRepository.findOne({ where: { id } });
    if (!user) return null;
    return this.libroRepository.remove(user);
  }
}
