import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PublicService {

  constructor(private prisma: PrismaService) {}

  async getFeed() {

  return this.prisma.blog.findMany({
    where: {
      isPublished: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

}
async getBlogBySlug(slug: string) {

  return this.prisma.blog.findFirst({
    where: {
      slug: slug,
      isPublished: true,
    },
  });

}

}
