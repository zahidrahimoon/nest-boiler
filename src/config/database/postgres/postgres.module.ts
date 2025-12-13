import { Module } from '@nestjs/common';
import { databaseProviders } from '../../../providers/database/postgres/postgres.provider';

@Module({
  providers: [...databaseProviders],
  exports: [...databaseProviders],
})
export class DatabaseModule {}
