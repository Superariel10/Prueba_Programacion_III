import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { LibrosService } from './libros.service';
import { CreateLibrosDto } from './dto/create-libros.dto';
import { UpdateLibrosDto } from './dto/update-libros.dto';

@Controller('libro')
export class LibrosController {
  constructor(private readonly librosService: LibrosService) {}

  @Post()
  create(@Body() createLibrosDto: CreateLibrosDto) {
    return this.librosService.create(createLibrosDto);
  }

  @Get()
  findAll() {
    return this.librosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.librosService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateLibrosDto: UpdateLibrosDto) {
    return this.librosService.update(id, updateLibrosDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.librosService.remove(id);
  }
}
