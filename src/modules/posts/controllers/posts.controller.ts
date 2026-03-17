import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { PostsService } from '../services/posts.service';
import { CreatePostDto } from '../dto/create-post.dto';
import { FeedQueryDto } from '../dto/feed-query.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { JwtPayload } from '../../../common/decorators/jwt-payload.decorator';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreatePostDto, @JwtPayload() payload: { userId: string }) {
    return this.postsService.create(payload.userId, dto);
  }

  @Get('feed')
  @UseGuards(JwtAuthGuard)
  getFeed(@Query() query: FeedQueryDto) {
    return this.postsService.getFeed(query);
  }
}
