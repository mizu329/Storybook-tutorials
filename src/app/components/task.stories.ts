import { moduleMetadata, Meta, StoryObj } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { TaskComponent, Task } from './task.component';

export default {
  title: 'Task',
  component: TaskComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, TaskComponent],
    }),
  ],
  argTypes: {
    onPinTask: { action: 'onPinTask' },
    onArchiveTask: { action: 'onArchiveTask' },
  },
} as Meta<TaskComponent>;

type Story = StoryObj<TaskComponent>;
// 共通のタスクデータ
const baseTask: Task = {
  id: '1',
  title: 'Test Task',
  state: 'TASK_INBOX', // Task型の文字列リテラルに合わせる
  updatedAt: new Date(2021, 0, 1, 9, 0),
};

export const Default: StoryObj<TaskComponent> = {
  args: {
    task: baseTask,
  },
};

export const Pinned: StoryObj<TaskComponent> = {
  args: {
    task: {
      ...baseTask,
      state: 'TASK_PINNED',
    },
  },
};

export const Archived: StoryObj<TaskComponent> = {
  args: {
    task: {
      ...baseTask,
      state: 'TASK_ARCHIVED',
    },
  },
};
