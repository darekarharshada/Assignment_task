import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-file-system',
  imports: [CommonModule],
  templateUrl: './file-system.component.html',
  styleUrl: './file-system.component.scss'
})
export class FileSystemComponent {
errorMessage = '';

selectedFile!: File;

onFileSelected(event: any) {

  const file = event.target.files[0];

  if (!file) {
    return;
  }

  // Allowed file extensions
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ];

  // Maximum file size (5 MB)
  const maxSize = 5 * 1024 * 1024;

  // Validate File Type
  if (!allowedTypes.includes(file.type)) {

    this.errorMessage = 'Only PDF, DOC, DOCX, XLS and XLSX files are allowed';

    return;

  }

  // Validate File Size
  if (file.size > maxSize) {

    this.errorMessage = 'File size should not exceed 5 MB';

    return;

  }

  this.errorMessage = '';

  this.selectedFile = file;

  console.log('Valid File', file);

}
}
