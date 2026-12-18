import { Global, Module } from '@nestjs/common';
import { DRIZZLE_DATABASE, getOfflineDb } from './offline-db';

/** 离线版数据库模块：本地 SQLite，无需外部 Postgres */
@Global()
@Module({
  providers: [
    {
      provide: DRIZZLE_DATABASE,
      useFactory: getOfflineDb,
    },
  ],
  exports: [DRIZZLE_DATABASE],
})
export class DatabaseModule {}
