import { Controller, Get, Param } from '@nestjs/common';
import { PublicService } from './public.service';

@Controller('public')
export class PublicController {

  constructor(private publicService: PublicService) {}

  // GET /public/feed
  @Get('feed')
  getFeed() {
    return this.publicService.getFeed();
  }

  // GET /public/blogs/:slug
  @Get('blogs/:slug')
  getBlogBySlug(
    @Param('slug') slug: string
  ) {
    return this.publicService.getBlogBySlug(slug);
  }

}
