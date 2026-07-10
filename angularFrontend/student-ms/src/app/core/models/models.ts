export interface LoginRequest { email: string; password: string; }
export interface LoginResponse { token: string; fullName: string; email: string; role: string; userId: number; }
export interface ApiResponse<T> { success: boolean; message: string; data?: T; }

export interface UserDto { id: number; fullName: string; email: string; role: string; isActive: boolean; createdAt: string; }
export interface UpdateUserRequest { fullName: string; email: string; isActive: boolean; }

export interface StudentDto { id: number; userId: number; studentCode: string; fullName: string; email: string; course: string; phone?: string; enrollmentDate: string; address?: string; dateOfBirth?: string; }
export interface CreateStudentRequest { fullName: string; email: string; password: string; course: string; phone?: string; address?: string; dateOfBirth?: string; }
export interface UpdateStudentRequest { fullName: string; email: string; course: string; phone?: string; address?: string; dateOfBirth?: string; }

export interface TeacherDto { id: number; userId: number; teacherCode: string; fullName: string; email: string; department: string; phone?: string; joinDate: string; }
export interface CreateTeacherRequest { fullName: string; email: string; password: string; department: string; phone?: string; }
export interface UpdateTeacherRequest { fullName: string; email: string; department: string; phone?: string; }

export interface ExamDto { id: number; title: string; subject: string; description?: string; examDate: string; totalMarks: number; passingMarks: number; teacherId: number; teacherName: string; createdAt: string; }
export interface CreateExamRequest { title: string; subject: string; description?: string; examDate: string; totalMarks: number; passingMarks: number; }
export interface UpdateExamRequest { title: string; subject: string; description?: string; examDate: string; totalMarks: number; passingMarks: number; }

export interface ResultDto { id: number; studentId: number; studentName: string; studentCode: string; examId: number; examTitle: string; subject: string; marksObtained: number; totalMarks: number; passingMarks: number; percentage: number; grade: string; isPassed: boolean; remarks?: string; createdAt: string; }
export interface CreateResultRequest { studentId: number; examId: number; marksObtained: number; remarks?: string; }
export interface UpdateResultRequest { marksObtained: number; remarks?: string; }

export interface DashboardStats { totalStudents: number; totalTeachers: number; totalExams: number; totalResults: number; passedCount: number; failedCount: number; }
