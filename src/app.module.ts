import { Module } from '@nestjs/common';

import { IaModule } from './ia/ia.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [IaModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
