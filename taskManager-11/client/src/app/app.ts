
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  template: `
    <h2>Task Manager</h2>

    <input [(ngModel)]="title" placeholder="Task">
    <input [(ngModel)]="desc" placeholder="Description">
    <button (click)="add()">Add</button>

    <ul>
      <li *ngFor="let t of tasks">
        {{t.title}} - {{t.description}}
        <button (click)="delete(t._id)">Delete</button>
      </li>
    </ul>
  `
})
export class App {
  tasks: any[] = [];
  title = '';
  desc = '';

  constructor(private http: HttpClient) {
    this.load();
  }

  load() {
    this.http.get<any[]>('http://localhost:3000/tasks')
      .subscribe(data => this.tasks = data);
  }

  add() {
    if (!this.title.trim()) return;
    this.http.post('http://localhost:3000/tasks',
      { title: this.title, description: this.desc })
      .subscribe(() => {
        this.title = '';
        this.desc = '';
        this.load();
      });
  }

  delete(id: string) {
    this.http.delete('http://localhost:3000/tasks/' + id)
      .subscribe(() => this.load());
  }
}
