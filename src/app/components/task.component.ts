import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { Task } from '../models/task.model';

export interface Task {
  id: string;
  title: string;
  state: 'TASK_INBOX' | 'TASK_PINNED' | 'TASK_ARCHIVED';
  updatedAt: Date;
}

@Component({
  selector: 'app-task',
  standalone: true, // standalone コンポーネントにする
  imports: [CommonModule], // 必要なモジュールをインポート
  template: `
    <div class="list-item {{ task?.state }}">
      <label class="checkbox">
        <input
          type="checkbox"
          [checked]="task?.state === 'TASK_ARCHIVED'"
          disabled
          name="checked"
        />
        <span class="checkbox-custom" (click)="onArchive(task.id)"></span>
      </label>
      <div class="title">
        <input type="text" [value]="task?.title" readonly placeholder="Input title" />
      </div>
      <div class="actions">
        <a *ngIf="task?.state !== 'TASK_ARCHIVED'" (click)="onPin(task.id)">
          <span class="icon-star"></span>
        </a>
      </div>
    </div>
  `,
})
export class TaskComponent {
  @Input() task!: Task; // 必須入力

  @Output() onPinTask = new EventEmitter<string>();
  @Output() onArchiveTask = new EventEmitter<string>();

  /** Task をピンするイベント */
  onPin(id: string) {
    this.onPinTask.emit(id);
  }

  /** Task をアーカイブするイベント */
  onArchive(id: string) {
    this.onArchiveTask.emit(id);
  }
}
