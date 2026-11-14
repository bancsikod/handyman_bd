import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './user.schema.js';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  // Automatically seeds 1 dummy record into MongoDB if the collection is empty
  async onModuleInit() {
    const count = await this.userModel.countDocuments();
    if (count === 0) {
      await this.userModel.create({
        name: 'Dorel (Test Handyman)',
        role: 'Master Electrician',
      });
    }
  }

  // Fetches all users directly from MongoDB
  async findAll(): Promise<User[]> {
    return this.userModel.find().exec();
  }
}