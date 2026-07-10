using StudentMS.API.Models.Enums;

namespace StudentMS.API.Models.DTOs
{
    // Auth
    public record LoginRequest(string Email, string Password);
    public record LoginResponse(string Token, string FullName, string Email, string Role, int UserId);
    public record RegisterRequest(string FullName, string Email, string Password, Role Role);

    // User
    public record UserDto(int Id, string FullName, string Email, string Role, bool IsActive, DateTime CreatedAt);
    public record CreateUserRequest(string FullName, string Email, string Password, Role Role);
    public record UpdateUserRequest(string FullName, string Email, bool IsActive);

    // Student
    public record StudentDto(int Id, int UserId, string StudentCode, string FullName, string Email,
        string Course, string? Phone, DateTime EnrollmentDate, string? Address, DateTime? DateOfBirth);
    public record CreateStudentRequest(string FullName, string Email, string Password,
        string Course, string? Phone, string? Address, DateTime? DateOfBirth);
    public record UpdateStudentRequest(string FullName, string Email, string Course,
        string? Phone, string? Address, DateTime? DateOfBirth);

    // Teacher
    public record TeacherDto(int Id, int UserId, string TeacherCode, string FullName,
        string Email, string Department, string? Phone, DateTime JoinDate);
    public record CreateTeacherRequest(string FullName, string Email, string Password,
        string Department, string? Phone);
    public record UpdateTeacherRequest(string FullName, string Email, string Department, string? Phone);

    // Exam
    public record ExamDto(int Id, string Title, string Subject, string? Description,
        DateTime ExamDate, int TotalMarks, int PassingMarks, int TeacherId,
        string TeacherName, DateTime CreatedAt);
    public record CreateExamRequest(string Title, string Subject, string? Description,
        DateTime ExamDate, int TotalMarks, int PassingMarks);
    public record UpdateExamRequest(string Title, string Subject, string? Description,
        DateTime ExamDate, int TotalMarks, int PassingMarks);

    // Result
    public record ResultDto(int Id, int StudentId, string StudentName, string StudentCode,
        int ExamId, string ExamTitle, string Subject, int MarksObtained, int TotalMarks,
        int PassingMarks, double Percentage, string Grade, bool IsPassed, string? Remarks, DateTime CreatedAt);
    public record CreateResultRequest(int StudentId, int ExamId, int MarksObtained, string? Remarks);
    public record UpdateResultRequest(int MarksObtained, string? Remarks);

    // Dashboard
    public record DashboardStats(int TotalStudents, int TotalTeachers, int TotalExams,
        int TotalResults, int PassedCount, int FailedCount);

    // Common
    public record ApiResponse<T>(bool Success, string Message, T? Data = default);
    public record PagedResponse<T>(bool Success, string Message, IEnumerable<T> Data,
        int TotalCount, int Page, int PageSize);
}
