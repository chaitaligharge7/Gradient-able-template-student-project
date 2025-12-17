import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule,CommonModule],
  standalone: true,

  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.scss'
})
export class StudentListComponent implements OnInit {
  constructor(private router: Router) {}
  students = [
    { id: 1, Name: 'Riya kadam', email: 'riyakadam121@gmail.com', age: 24, course: 'BSC' },
    { id: 2, Name: 'Seeta janak', email: 'seetakadam121@gmail.com', age: 24, course: 'MSC' },
    { id: 3, Name: 'Geeta manak', email: 'geetakadam121@gmail.com', age: 24, course: 'BE' },
    { id: 4, Name: 'Mona  tanak', email: 'Monakadam@gmail.com', age: 24, course: 'MSC' },
    { id: 5, Name: 'Sarika sanak', email: 'sarikakadam121@gmail.com', age: 24, course: 'BSC' },
    { id: 6, Name: 'Chaitali ranak', email: 'chaitalikadam121@gmail.com', age: 24, course: 'BSC' },
    { id: 7, Name: 'Sneha rtyu', email: 'snehakadam121@gmail.com', age: 24, course: 'BSC' }
  ];

  ngOnInit(): void {
    this.LoadStudents();
  }

   LoadStudents() {
    const savedData = localStorage.getItem('students') || '[]';
    this.students = savedData ? JSON.parse(savedData) : [];
  }

   addStudent() {
    console.log('clciked');
    this.router.navigate(['/add-student']);
  }

    EditStudent(student: any) {
    console.log('edit');
    this.router.navigate(['/add-student'], {
      state: { studentData: student },
    });
  }

    deleteStudent(student: any) {
    const confirmDelete = confirm(`Are you sure you want to delete ${student.Name}?`);
    if (confirmDelete) {
      this.students = this.students.filter((s) => s.id !== student.id);
      localStorage.setItem('students', JSON.stringify(this.students));
    }
  }
}
