import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'approval-modal',
  imports: [FormsModule],
  templateUrl: './approval-modal.html',
  styleUrl: './approval-modal.scss',
})
export class ApprovalModal {
  @Input() topicText: string = '';
  @Input() topicNo: string = '';
  @Input() status: string = '';
  @Output() closeEvent = new EventEmitter<boolean>();
  @Output() approveEvent = new EventEmitter<string>();
  @Output() rejectEvent = new EventEmitter<string>();

  reason: string = '';

  confirm() {
    switch (this.status) {
      case 'A' :
        this.approveEvent.emit(this.reason);
        break;
      case 'R' :
        this.rejectEvent.emit(this.reason);
        break;
    }
    this.closeEvent.emit(false);
  }

  close() {
    this.closeEvent.emit(false);
  }
}
