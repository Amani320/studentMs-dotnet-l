import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ApiResponse, StudentDto, CreateStudentRequest, UpdateStudentRequest,
  TeacherDto, CreateTeacherRequest, UpdateTeacherRequest,
  ExamDto, CreateExamRequest, UpdateExamRequest,
  ResultDto, CreateResultRequest, UpdateResultRequest,
  DashboardStats, UserDto, UpdateUserRequest
} from '../models/models';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private url = `${environment.apiUrl}/students`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<ApiResponse<StudentDto[]>> { return this.http.get<ApiResponse<StudentDto[]>>(this.url); }
  getById(id: number): Observable<ApiResponse<StudentDto>> { return this.http.get<ApiResponse<StudentDto>>(`${this.url}/${id}`); }
  getByUserId(userId: number): Observable<ApiResponse<StudentDto>> { return this.http.get<ApiResponse<StudentDto>>(`${this.url}/by-user/${userId}`); }
  create(req: CreateStudentRequest): Observable<ApiResponse<StudentDto>> { return this.http.post<ApiResponse<StudentDto>>(this.url, req); }
  update(id: number, req: UpdateStudentRequest): Observable<ApiResponse<StudentDto>> { return this.http.put<ApiResponse<StudentDto>>(`${this.url}/${id}`, req); }
  delete(id: number): Observable<ApiResponse<boolean>> { return this.http.delete<ApiResponse<boolean>>(`${this.url}/${id}`); }
}

@Injectable({ providedIn: 'root' })
export class TeacherService {
  private url = `${environment.apiUrl}/teachers`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<ApiResponse<TeacherDto[]>> { return this.http.get<ApiResponse<TeacherDto[]>>(this.url); }
  getById(id: number): Observable<ApiResponse<TeacherDto>> { return this.http.get<ApiResponse<TeacherDto>>(`${this.url}/${id}`); }
  create(req: CreateTeacherRequest): Observable<ApiResponse<TeacherDto>> { return this.http.post<ApiResponse<TeacherDto>>(this.url, req); }
  update(id: number, req: UpdateTeacherRequest): Observable<ApiResponse<TeacherDto>> { return this.http.put<ApiResponse<TeacherDto>>(`${this.url}/${id}`, req); }
  delete(id: number): Observable<ApiResponse<boolean>> { return this.http.delete<ApiResponse<boolean>>(`${this.url}/${id}`); }
}

@Injectable({ providedIn: 'root' })
export class ExamService {
  private url = `${environment.apiUrl}/exams`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<ApiResponse<ExamDto[]>> { return this.http.get<ApiResponse<ExamDto[]>>(this.url); }
  getById(id: number): Observable<ApiResponse<ExamDto>> { return this.http.get<ApiResponse<ExamDto>>(`${this.url}/${id}`); }
  getByTeacher(teacherId: number): Observable<ApiResponse<ExamDto[]>> { return this.http.get<ApiResponse<ExamDto[]>>(`${this.url}/teacher/${teacherId}`); }
  create(req: CreateExamRequest): Observable<ApiResponse<ExamDto>> { return this.http.post<ApiResponse<ExamDto>>(this.url, req); }
  update(id: number, req: UpdateExamRequest): Observable<ApiResponse<ExamDto>> { return this.http.put<ApiResponse<ExamDto>>(`${this.url}/${id}`, req); }
  delete(id: number): Observable<ApiResponse<boolean>> { return this.http.delete<ApiResponse<boolean>>(`${this.url}/${id}`); }
}

@Injectable({ providedIn: 'root' })
export class ResultService {
  private url = `${environment.apiUrl}/results`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<ApiResponse<ResultDto[]>> { return this.http.get<ApiResponse<ResultDto[]>>(this.url); }
  getByStudent(studentId: number): Observable<ApiResponse<ResultDto[]>> { return this.http.get<ApiResponse<ResultDto[]>>(`${this.url}/student/${studentId}`); }
  getByExam(examId: number): Observable<ApiResponse<ResultDto[]>> { return this.http.get<ApiResponse<ResultDto[]>>(`${this.url}/exam/${examId}`); }
  create(req: CreateResultRequest): Observable<ApiResponse<ResultDto>> { return this.http.post<ApiResponse<ResultDto>>(this.url, req); }
  update(id: number, req: UpdateResultRequest): Observable<ApiResponse<ResultDto>> { return this.http.put<ApiResponse<ResultDto>>(`${this.url}/${id}`, req); }
  delete(id: number): Observable<ApiResponse<boolean>> { return this.http.delete<ApiResponse<boolean>>(`${this.url}/${id}`); }
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private url = `${environment.apiUrl}/users`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<ApiResponse<UserDto[]>> { return this.http.get<ApiResponse<UserDto[]>>(this.url); }
  update(id: number, req: UpdateUserRequest): Observable<ApiResponse<UserDto>> { return this.http.put<ApiResponse<UserDto>>(`${this.url}/${id}`, req); }
  delete(id: number): Observable<ApiResponse<boolean>> { return this.http.delete<ApiResponse<boolean>>(`${this.url}/${id}`); }
  toggle(id: number): Observable<ApiResponse<boolean>> { return this.http.patch<ApiResponse<boolean>>(`${this.url}/${id}/toggle`, {}); }
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(private http: HttpClient) {}
  getStats(): Observable<ApiResponse<DashboardStats>> { return this.http.get<ApiResponse<DashboardStats>>(`${environment.apiUrl}/dashboard/stats`); }
}
