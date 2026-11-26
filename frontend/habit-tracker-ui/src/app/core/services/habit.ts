import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  Habit,
  CreateHabit,
  UpdateHabit
} from '../../models/habit';

@Injectable({
  providedIn: 'root'
})
export class HabitService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/Habit`;

  getAll(): Observable<Habit[]> {
    return this.http.get<Habit[]>(this.apiUrl);
  }

  getById(id: number): Observable<Habit> {
    return this.http.get<Habit>(`${this.apiUrl}/${id}`);
  }

  create(request: CreateHabit): Observable<Habit> {
    return this.http.post<Habit>(this.apiUrl, request);
  }

  update(id: number, request: UpdateHabit): Observable<Habit> {
    return this.http.put<Habit>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}