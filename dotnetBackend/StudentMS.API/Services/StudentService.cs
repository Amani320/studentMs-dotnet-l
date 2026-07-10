using Microsoft.EntityFrameworkCore;
using StudentMS.API.Data;
using StudentMS.API.Models.DTOs;
using StudentMS.API.Models.Entities;
using StudentMS.API.Models.Enums;
using StudentMS.API.Repositories.Interfaces;
using StudentMS.API.Services.Interfaces;

namespace StudentMS.API.Services
{
    public class StudentService : IStudentService
    {
        private readonly IUnitOfWork _uow;
        private readonly ApplicationDbContext _ctx;

        public StudentService(IUnitOfWork uow, ApplicationDbContext ctx)
        {
            _uow = uow;
            _ctx = ctx;
        }

        public async Task<ApiResponse<IEnumerable<StudentDto>>> GetAllStudentsAsync()
        {
            var students = await _ctx.Students
                .Include(s => s.User)
                .OrderBy(s => s.User.FullName)
                .Select(s => ToDto(s))
                .ToListAsync();
            return new ApiResponse<IEnumerable<StudentDto>>(true, "Success", students);
        }

        public async Task<ApiResponse<StudentDto>> GetStudentByIdAsync(int id)
        {
            var s = await _ctx.Students.Include(s => s.User).FirstOrDefaultAsync(s => s.Id == id);
            if (s == null) return new ApiResponse<StudentDto>(false, "Student not found.");
            return new ApiResponse<StudentDto>(true, "Success", ToDto(s));
        }

        public async Task<ApiResponse<StudentDto>> GetStudentByUserIdAsync(int userId)
        {
            var s = await _ctx.Students.Include(s => s.User).FirstOrDefaultAsync(s => s.UserId == userId);
            if (s == null) return new ApiResponse<StudentDto>(false, "Student not found.");
            return new ApiResponse<StudentDto>(true, "Success", ToDto(s));
        }

        public async Task<ApiResponse<StudentDto>> CreateStudentAsync(CreateStudentRequest req)
        {
            var exists = await _uow.Users.FirstOrDefaultAsync(u => u.Email == req.Email);
            if (exists != null) return new ApiResponse<StudentDto>(false, "Email already in use.");

            var count = await _uow.Students.CountAsync();
            var code = $"STU{(count + 1):D4}";

            var user = new User
            {
                FullName = req.FullName,
                Email = req.Email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(req.Password),
                Role = Role.Student
            };
            await _uow.Users.AddAsync(user);
            await _uow.SaveChangesAsync();

            var student = new Student
            {
                UserId = user.Id,
                StudentCode = code,
                Course = req.Course,
                Phone = req.Phone,
                Address = req.Address,
                DateOfBirth = req.DateOfBirth
            };
            await _uow.Students.AddAsync(student);
            await _uow.SaveChangesAsync();

            student.User = user;
            return new ApiResponse<StudentDto>(true, "Student created successfully.", ToDto(student));
        }

        public async Task<ApiResponse<StudentDto>> UpdateStudentAsync(int id, UpdateStudentRequest req)
        {
            var s = await _ctx.Students.Include(s => s.User).FirstOrDefaultAsync(s => s.Id == id);
            if (s == null) return new ApiResponse<StudentDto>(false, "Student not found.");

            s.User.FullName = req.FullName;
            s.User.Email = req.Email;
            s.Course = req.Course;
            s.Phone = req.Phone;
            s.Address = req.Address;
            s.DateOfBirth = req.DateOfBirth;

            await _uow.SaveChangesAsync();
            return new ApiResponse<StudentDto>(true, "Student updated.", ToDto(s));
        }

        public async Task<ApiResponse<bool>> DeleteStudentAsync(int id)
        {
            var s = await _uow.Students.GetByIdAsync(id);
            if (s == null) return new ApiResponse<bool>(false, "Student not found.");
            var user = await _uow.Users.GetByIdAsync(s.UserId);
            if (user != null) _uow.Users.Remove(user);
            await _uow.SaveChangesAsync();
            return new ApiResponse<bool>(true, "Student deleted.", true);
        }

        private static StudentDto ToDto(Student s) => new(
            s.Id, s.UserId, s.StudentCode, s.User.FullName, s.User.Email,
            s.Course, s.Phone, s.EnrollmentDate, s.Address, s.DateOfBirth);
    }
}
