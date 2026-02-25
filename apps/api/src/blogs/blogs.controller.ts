import { Body, Controller, Post, Req, UseGuards, Get, Patch, Param, Delete } from '@nestjs/common';
import { BlogsService } from './blogs.service';

import { JwtAuthGuard } from '../auth/guards/jwt.guard';

import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';

@Controller('blogs')
export class BlogsController {

  constructor(private blogsService: BlogsService) {}

  //FOR CREATE BLOGS
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Req() req: any, @Body() body: CreateBlogDto) {
    return this.blogsService.createBlog(req.user.userId, body);
  }

  //FOR GETTING BLOGS
  @UseGuards(JwtAuthGuard)
  @Get()
  getMyBlogs(@Req() req: any) {
    return this.blogsService.getMyBlogs(req.user.userId);
  }

  //FOR UPDATE
  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  updateBlog(@Req() req: any, @Param('id') id: string, @Body() body: UpdateBlogDto) {
    return this.blogsService.updateBlog(req.user.userId, id, body);
  }

  // FOR DELETE
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  deleteBlog(@Req() req: any, @Param('id') id: string) {
    return this.blogsService.deleteBlog(req.user.userId, id);
  }

}