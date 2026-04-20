import { Students } from './../students/students';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MyData } from '../../service/my-data';
// import { Service } from '../../service/service';

@Component({
  selector: 'app-add-student',
  imports: [ReactiveFormsModule],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css',
})
export class AddStudent {
  editIndex: number | null = null;

  ngOnInit() {
    this.myData.selectedData$.subscribe((res) => {
      if (res) {
        this.myForm.patchValue((res as any).student);
        this.editIndex = (res as any).index;
      }
    });
  }
  router: any = inject(Router);
  myForm = new FormGroup({
    id: new FormControl('', [Validators.required]),
    fName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    lName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    age: new FormControl('', Validators.required),
    gender: new FormControl('', Validators.required),
    gpa: new FormControl(' ', Validators.required),
    email: new FormControl('', Validators.email),
    city: new FormControl(''),
    country: new FormControl(''),
    address: new FormControl(''),
    phone: new FormControl('', [Validators.required]),
    department: new FormControl(''),
    level: new FormControl(''),
    date: new FormControl(' ', [Validators.required]),
    isActive: new FormControl(' ', Validators.required),
  });
  private readonly myData = inject(MyData);
  x: string = '';
  successAdded: string = '';
  updatedData: string = '';
  submit() {
    if (this.editIndex !== null) {
      this.myData.updateData(this.editIndex, this.myForm.value);
      this.updatedData = 'Student updated successfully 🎉🥳';
    } else {
      if (this.myForm.valid) {
        this.myData.setData(this.myForm.value);
        this.successAdded = 'Student added successfully 🎉🥳';
        this.myForm.reset();
        this.x = '';
      } else {
        this.x = 'Please enter a valid data ';
        this.successAdded = ' ';
      }
    }
  }
}
