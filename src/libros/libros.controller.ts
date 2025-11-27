import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { LibrosService } from './users.service';
import { LibrosUserDto } from './dto/create-user.dto';
import { LibrosUserDto } from './dto/update-user.dto';

@Controller('users')
export class LibrosController {
  constructor(private readonly librosService: LibrosService) {}

  @Post()
  create(@Body() createLibrosDto: LibrosUserDto) {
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
