import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs'; // הוספנו את זה

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './task.html',
  styleUrl: './task.css'
})
export class TaskComponent implements OnInit {
  taskForm!: FormGroup;
  // משתנה שזוכר את המשימות בצורה עקבית
  private tasksSubject = new BehaviorSubject<any[]>([]);
  tasks$ = this.tasksSubject.asObservable();
  
  private apiUrl = 'https://localhost:7196/api/tasks'; 

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      dueDate: ['', Validators.required],
      isComplete: [false]
    });
    this.loadTasks();
  }

  loadTasks(): void {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (data) => this.tasksSubject.next(data || []),
      error: (err) => console.error('שגיאה בטעינת הנתונים:', err)
    });
  }

  onSaveTask(): void {
    if (this.taskForm.valid) {
      this.http.post(this.apiUrl, this.taskForm.value).subscribe(() => {
        this.loadTasks();
        this.taskForm.reset({ isComplete: false });
      });
    }
  }

  toggleTask(task: any) {
    task.isComplete = !task.isComplete;
  }
}