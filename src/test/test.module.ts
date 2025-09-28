import { Module } from '@nestjs/common';
import { TestController } from './test.controller';

/**
 * Test module for demonstrating authentication functionality
 */
@Module({
  controllers: [TestController],
})
export class TestModule {}
