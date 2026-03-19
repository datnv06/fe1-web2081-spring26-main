import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-add-story',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-story.html',
  styleUrl: './add-story.css',
})
export class AddStory {

  addForm: FormGroup;
  loading = false;
  error = '';
  success = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {

    this.addForm = this.fb.group({
      title: ['', Validators.required],
      author: [''],
      year: [''],
      genre: [''],
      views: ['']
    });

  }

  submitForm() {

    if (this.addForm.invalid) {
      this.error = "Không được để trống";
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    const data = this.addForm.value;

    this.http.post('http://localhost:3000/stories', data).subscribe({
      next: () => {
        this.loading = false;
        this.success = 'Thêm truyện thành công';
        this.addForm.reset();
      },
      error: () => {
        this.loading = false;
        this.error = 'Có lỗi xảy ra';
      }
    });

  }

}
