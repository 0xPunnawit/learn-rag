import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PromptEntity } from './entities/prompt.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PromptEntity])],
  exports: [TypeOrmModule],
})
export class PromptModule {}
