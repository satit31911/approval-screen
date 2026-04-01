import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'loading',
  imports: [CommonModule, FormsModule],
  templateUrl: './loading.html',
  styleUrl: './loading.scss',
})
export class Loading {
}
