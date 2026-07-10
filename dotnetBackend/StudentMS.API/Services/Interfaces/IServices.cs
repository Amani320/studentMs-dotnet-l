using StudentMS.API.Models.DTOs;

namespace StudentMS.API.Services.Interfaces
{
    public interface IAuthService
    {
        Task<ApiResponse<LoginResponse>> LoginAsync(LoginRequest request);
    }

    public interface IUserService
    {
        Task<ApiResponse<IEnumerable<UserDto>>> GetAllUsersAsync();
        Task<ApiResponse<UserDto>> GetUserByIdAsync(int id);
        Task<ApiResponse<UserDto>> UpdateUserAsync(int id, UpdateUserRequest request);
        Task<ApiResponse<bool>> DeleteUserAsync(int id);
        Task<ApiResponse<bool>> ToggleUserStatusAsync(int id);
    }

    public interface IStudentService
    {
        Task<ApiResponse<IEnumerable<StudentDto>>> GetAllStudentsAsync();
        Task<ApiResponse<StudentDto>> GetStudentByIdAsync(int id);
        Task<ApiResponse<StudentDto>> GetStudentByUserIdAsync(int userId);
        Task<ApiResponse<StudentDto>> CreateStudentAsync(CreateStudentRequest request);
        Task<ApiResponse<StudentDto>> UpdateStudentAsync(int id, UpdateStudentRequest request);
        Task<ApiResponse<bool>> DeleteStudentAsync(int id);
    }

    public interface ITeacherService
    {
        Task<ApiResponse<IEnumerable<TeacherDto>>> GetAllTeachersAsync();
        Task<ApiResponse<TeacherDto>> GetTeacherByIdAsync(int id);
        Task<ApiResponse<TeacherDto>> CreateTeacherAsync(CreateTeacherRequest request);
        Task<ApiResponse<TeacherDto>> UpdateTeacherAsync(int id, UpdateTeacherRequest request);
        Task<ApiResponse<bool>> DeleteTeacherAsync(int id);
    }

    public interface IExamService
    {
        Task<ApiResponse<IEnumerable<ExamDto>>> GetAllExamsAsync();
        Task<ApiResponse<ExamDto>> GetExamByIdAsync(int id);
        Task<ApiResponse<IEnumerable<ExamDto>>> GetExamsByTeacherAsync(int teacherId);
        Task<ApiResponse<ExamDto>> CreateExamAsync(CreateExamRequest request, int teacherId);
        Task<ApiResponse<ExamDto>> UpdateExamAsync(int id, UpdateExamRequest request, int teacherId);
        Task<ApiResponse<bool>> DeleteExamAsync(int id, int teacherId);
    }

    public interface IResultService
    {
        Task<ApiResponse<IEnumerable<ResultDto>>> GetAllResultsAsync();
        Task<ApiResponse<ResultDto>> GetResultByIdAsync(int id);
        Task<ApiResponse<IEnumerable<ResultDto>>> GetResultsByStudentAsync(int studentId);
        Task<ApiResponse<IEnumerable<ResultDto>>> GetResultsByExamAsync(int examId);
        Task<ApiResponse<ResultDto>> CreateResultAsync(CreateResultRequest request);
        Task<ApiResponse<ResultDto>> UpdateResultAsync(int id, UpdateResultRequest request);
        Task<ApiResponse<bool>> DeleteResultAsync(int id);
    }

    public interface IDashboardService
    {
        Task<ApiResponse<DashboardStats>> GetStatsAsync();
    }
}
