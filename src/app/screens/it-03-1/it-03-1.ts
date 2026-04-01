import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApprovalTable } from '../../components/approval-table/approval-table';
import { DocumentApprovalService } from '../../services/document-approval';
import { ApprovalDocument } from '../../data/model/approval-documents';
import { ApprovalModal } from '../../components/approval-modal/approval-modal';
import { CommonModule } from '@angular/common';
import { Loading } from '../../components/loading/loading';

@Component({
  selector: 'app-it-03-1',
  imports: [
    CommonModule,
    ApprovalModal,
    ApprovalTable,
    Loading
  ],
  templateUrl: './it-03-1.html',
  styleUrl: './it-03-1.scss',
})
export class IT031 implements OnInit {
  constructor(private readonly router: Router, private readonly documentApprovalService: DocumentApprovalService) {}
  isLoading: boolean = false;
  isConfirmApprove: boolean = false;
  documents: ApprovalDocument[] = [];
  approveText: string = 'อนุมัติ';
  rejectText: string = 'ไม่อนุมัติ';
  topicText: string = '';
  topicNo: string = '';
  clickedStatus: string = '';

  get isNoSelection(): boolean {
    return !this.documents.some(doc => doc.isSelected);
  }

  onApprove(): void {
    if (this.isNoSelection) return;
    this.clickedStatus = 'A'
    this.topicText = this.approveText;
    this.topicNo = '2';
    this.isConfirmApprove = true;
  }

  approveDocument(reason: any): void {
    this.isLoading = true;
    const selectedDoc = this.documents.filter(doc => doc.isSelected).map(doc => ({
      ...doc,
      reason: reason,
      status: this.clickedStatus
    }));
    this.documentApprovalService.updateDocumentList(selectedDoc).subscribe({
      next: () => {
        this.getDocumentData();
        this.isConfirmApprove = false; 
      },
      error: (err) => {
        console.error('Update Failed:', err);
        alert('เกิดข้อผิดพลาดในการอัปเดตข้อมูล');
        this.isLoading = false;
      }
    })
  }

  onReject(): void {
    if (this.isNoSelection) return;
    this.clickedStatus = 'R'
    this.topicText = this.rejectText;
    this.topicNo = '3';
    this.isConfirmApprove = true;
  }

  rejectDocument(reason: any): void {
    this.isLoading = true;
    const selectedDoc = this.documents.filter(doc => doc.isSelected).map(doc => ({
      ...doc,
      reason: reason,
      status: this.clickedStatus
    }));
    this.documentApprovalService.updateDocumentList(selectedDoc).subscribe({
      next: () => {
        this.getDocumentData();
        this.isConfirmApprove = false; 
      },
      error: (err) => {
        console.error('Update Failed:', err);
        alert('เกิดข้อผิดพลาดในการอัปเดตข้อมูล');
        this.isLoading = false;
      }
    })
  }

  ngOnInit(): void {
    this.getDocumentData();
  }

  getDocumentData(): void {
    this.isLoading = true;
      this.documentApprovalService.getDocumentList().subscribe({
        next: (res) => {
          this.documents = res;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Update Failed:', err);
          alert('เกิดข้อผิดพลาดในการอัปเดตข้อมูล');
          this.isLoading = false;
        }
      });
  }
}
