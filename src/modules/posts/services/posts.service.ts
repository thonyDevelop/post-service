import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CreatePostDto } from '../dto/create-post.dto';
import { FeedQueryDto } from '../dto/feed-query.dto';

export interface PostRow {
  id: string;
  user_id: string;
  content: string;
  created_at: Date;
  updated_at: Date;
}

@Injectable()
export class PostsService {
  constructor(private readonly dataSource: DataSource) {}

  async create(userId: string, dto: CreatePostDto): Promise<PostRow> {
    const rows = await this.dataSource.query<PostRow[]>(
      'SELECT * FROM create_post($1, $2)',
      [userId, dto.content],
    );
    if (!rows?.length) throw new Error('create_post returned no row');
    return rows[0];
  }

  async getFeed(query: FeedQueryDto): Promise<PostRow[]> {
    const limit = query.limit ?? 20;
    const offset = query.offset ?? 0;
    const rows = await this.dataSource.query<PostRow[]>(
      'SELECT * FROM get_posts_feed($1, $2)',
      [limit, offset],
    );
    return rows ?? [];
  }
}
