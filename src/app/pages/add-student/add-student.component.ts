import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-student',
  standalone: true,

  imports: [ReactiveFormsModule, FormsModule, CommonModule],

  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.scss']
})
export class AddStudentComponent implements OnInit {
  formvalue!: FormGroup;
  isEdit = false;
  isEditeId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {}

  //forms valiadtion
  ngOnInit(): void {
    this.formvalue = this.fb.group({
      Name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      age: ['', [Validators.required, Validators.min(1)]],
      course: ['', Validators.required]
    });

    //for patchvalue prefilled purpose for edit functinality//
    const newState: any = history.state?.studentData;

    if (newState) {
      this.isEdit = true;
      this.isEditeId = newState.id;
      this.formvalue.patchValue(newState); // Prefill form
    }
  }

  saveStudent() {
    if (this.formvalue.invalid) return;
    //formsvalue in formdata
    const formData = this.formvalue.value;

    //fetch data in local storage
    const savedStudents = localStorage.getItem('students') || '[]';
    const studentsArray = savedStudents ? JSON.parse(savedStudents) : [];

    if (this.isEdit) {
      // **** UPDATE EXISTING STUDENT ****

      // Find index of student being edited
      const index = studentsArray.findIndex((s: any) => s.id === this.isEditeId);

      // Update the record
      studentsArray[index] = {
        id: this.isEditeId, // keep same ID
        ...formData
      };
    } else {
      //for uniq id and formvalur combined{}

      const newStudent = {
        id: Date.now(), // unique id
        ...this.formvalue.value
      };

      studentsArray.push(newStudent);
    }

    localStorage.setItem('students', JSON.stringify(studentsArray)); //save to localstorage
    this.router.navigate(['/students']); //navigate to dashboard for displaying updated all data
  }

  cancel() {
    this.formvalue.reset();
  }
}
