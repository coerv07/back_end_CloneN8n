import { Module } from '@nestjs/common';

import { WorkflowController } from './workflow.controller';

@Module({
  controllers: [WorkflowController],
  providers: [],
})
export class WorkflowModule { }
