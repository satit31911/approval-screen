import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApprovalDocument } from '../data/model/approval-documents';

@Injectable({
  providedIn: 'root'
})
export class DocumentApprovalService {

  private apiUrl = 'http://localhost:5151/approval';

  constructor(private http: HttpClient) {}

  getDocumentList(): Observable<ApprovalDocument[]> {
    return  this.http.get<ApprovalDocument[]>(`${this.apiUrl}/documents`)
  }

  updateDocumentList(req: ApprovalDocument[]): Observable<ApprovalDocument[]> {
    return  this.http.patch<ApprovalDocument[]>(`${this.apiUrl}/documents`, req)
  }
}