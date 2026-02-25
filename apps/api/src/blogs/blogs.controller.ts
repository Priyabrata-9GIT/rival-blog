import {
  Body,
  Controller,
  Post,
  Req,
  UseGuards,
  Get,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { BlogsService } from './blogs.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';

@Controller('blogs')
export class BlogsController {
  constructor(private blogsService: BlogsService) {}

  // CREATE BLOG
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Req() req: any, @Body() body: CreateBlogDto) {
    return this.blogsService.createBlog(req.user.userId, body);
  }

  // MY BLOGS (this matches frontend /blogs/my)
  @UseGuards(JwtAuthGuard)
  @Get('my')
  getMyBlogs(@Req() req: any) {
    return this.blogsService.getMyBlogs(req.user.userId);
  }

  // UPDATE BLOG
  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  updateBlog(@Req() req: any, @Param('id') id: string, @Body() body: UpdateBlogDto) {
    return this.blogsService.updateBlog(req.user.userId, id, body);
  }

  // DELETE BLOG
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  deleteBlog(@Req() req: any, @Param('id') id: string) {
    return this.blogsService.deleteBlog(req.user.userId, id);
  }


  @UseGuards(JwtAuthGuard)
  @Get(':id')
  getOne(@Req() req: any, @Param('id') id: string) {
    return this.blogsService.getBlogById(req.user.userId, id);
  }
}