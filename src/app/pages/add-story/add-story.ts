import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-story',
  imports: [ReactiveFormsModule,CommonModule ],
  templateUrl: './add-story.html',
  styleUrl: './add-story.css',
})
export class AddStory {
  addForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.addForm = this.fb.group({
      name: ['', Validators.required],          // bắt buộc
      author: [''],
      price: [0, [Validators.required, Validators.min(1)]], // > 0
      category: [''],
      views: [0]
    });
  }

  submitForm() {
    if (this.addForm.invalid) {
      this.addForm.markAllAsTouched();
      return;
    }

    console.log(this.addForm.value);
    alert('Thêm truyện thành công!');
    this.addForm.reset();
  }
}
