import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { SharedModule } from './shared/shared.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [SharedModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}