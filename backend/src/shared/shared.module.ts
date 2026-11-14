import { Module, Global } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

@Global() // This makes the DB connection available everywhere without re-importing
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI as string),
  ],
  exports: [MongooseModule], // Export it so other modules can use the DB
})
export class SharedModule {}