import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';

@Injectable()
export class BlogsService {
  constructor(private prisma: PrismaService) {}

  async createBlog(userId: string, data: CreateBlogDto) {
    const slug = data.title.toLowerCase().replaceAll(' ', '-');

    return this.prisma.blog.create({
      data: {
        title: data.title,
        content: data.content,
        isPublished: data.isPublished,
        slug,
        userId,
      },
    });
  }

  async getMyBlogs(userId: string) {
    return this.prisma.blog.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateBlog(userId: string, blogId: string, data: UpdateBlogDto) {
    return this.prisma.blog.updateMany({
      where: { id: blogId, userId },
      data: {
        title: data.title,
        content: data.content,
        isPublished: data.isPublished,
      },
    });
  }

  async deleteBlog(userId: string, blogId: string) {
    return this.prisma.blog.deleteMany({
      where: { id: blogId, userId },
    });
  }

  async getBlogById(userId: string, blogId: string) {
  return this.prisma.blog.findFirst({
    where: {
      id: blogId,
      userId: userId,
    },
  });
}
}