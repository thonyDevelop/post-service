import { Module } from '@nestjs/common';
import { DatabaseModule } from './config/database/database.module';
import { PostsModule } from './modules/posts/posts.module';

@Module({
  imports: [DatabaseModule, PostsModule],
})
export class AppModule {}
