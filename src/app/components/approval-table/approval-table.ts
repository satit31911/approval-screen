import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApprovalDocument } from '../../data/model/approval-documents';

@Component({
  selector: 'approval-table',
  imports: [CommonModule, FormsModule],
  templateUrl: './approval-table.html',
  styleUrl: './approval-table.scss',
})
export class ApprovalTable {
  @Input() documents: ApprovalDocument[] = [];
  isAllSelected: boolean = false;

  statusMap: Record<string, string> = {
    W: 'รออนุมัติ',
    A: 'อนุมัติ',
    R: 'ไม่อนุมัติ'
  };

  get isNoWaitListed(): boolean {
    return !this.documents.some(doc => doc.status === 'W');
  }

  onCheckAll() {
    this.documents.filter(doc => doc.status === 'W').forEach(doc => {
      doc.isSelected = this.isAllSelected;
    });
  }

  onItemCheck() {
    this.isAllSelected = this.documents.filter(doc => doc.status === 'W').every(doc => doc.isSelected);
  }
}
