using Microsoft.EntityFrameworkCore;
using StudentMS.API.Data;
using StudentMS.API.Models.DTOs;
using StudentMS.API.Models.Entities;
using StudentMS.API.Models.Enums;
using StudentMS.API.Repositories.Interfaces;
using StudentMS.API.Services.Interfaces;

namespace StudentMS.API.Services
{
    public class TeacherService : ITeacherService
    {
        private readonly IUnitOfWork _uow;
        private readonly ApplicationDbContext _ctx;

        public TeacherService(IUnitOfWork uow, ApplicationDbContext ctx)
        {
            _uow = uow;
            _ctx = ctx;
        }

        public async Task<ApiResponse<IEnumerable<TeacherDto>>> GetAllTeachersAsync()
        {
            var teachers = await _ctx.Teachers.Include(t => t.User)
                .OrderBy(t => t.User.FullName)
                .Select(t => ToDto(t)).ToListAsync();
            return new ApiResponse<IEnumerable<TeacherDto>>(true, "Success", teachers);
        }

        public async Task<ApiResponse<TeacherDto>> GetTeacherByIdAsync(int id)
        {
            var t = await _ctx.Teachers.Include(t => t.User).FirstOrDefaultAsync(t => t.Id == id);
            if (t == null) return new ApiResponse<TeacherDto>(false, "Teacher not found.");
            return new ApiResponse<TeacherDto>(true, "Success", ToDto(t));
        }

        public async Task<ApiResponse<TeacherDto>> CreateTeacherAsync(CreateTeacherRequest req)
        {
            var exists = await _uow.Users.FirstOrDefaultAsync(u => u.Email == req.Email);
            if (exists != null) return new ApiResponse<TeacherDto>(false, "Email already in use.");

            var count = await _uow.Teachers.CountAsync();
            var code = $"TCH{(count + 1):D4}";

            var user = new User
            {
                FullName = req.FullName,
                Email = req.Email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(req.Password),
                Role = Role.Teacher
            };
            await _uow.Users.AddAsync(user);
            await _uow.SaveChangesAsync();

            var teacher = new Teacher
            {
                UserId = user.Id,
                TeacherCode = code,
                Department = req.Department,
                Phone = req.Phone
            };
            await _uow.Teachers.AddAsync(teacher);
            await _uow.SaveChangesAsync();

            teacher.User = user;
            return new ApiResponse<TeacherDto>(true, "Teacher created.", ToDto(teacher));
        }

        public async Task<ApiResponse<TeacherDto>> UpdateTeacherAsync(int id, UpdateTeacherRequest req)
        {
            var t = await _ctx.Teachers.Include(t => t.User).FirstOrDefaultAsync(t => t.Id == id);
            if (t == null) return new ApiResponse<TeacherDto>(false, "Teacher not found.");

            t.User.FullName = req.FullName;
            t.User.Email = req.Email;
            t.Department = req.Department;
            t.Phone = req.Phone;

            await _uow.SaveChangesAsync();
            return new ApiResponse<TeacherDto>(true, "Teacher updated.", ToDto(t));
        }

        public async Task<ApiResponse<bool>> DeleteTeacherAsync(int id)
        {
            var t = await _uow.Teachers.GetByIdAsync(id);
            if (t == null) return new ApiResponse<bool>(false, "Teacher not found.");
            var user = await _uow.Users.GetByIdAsync(t.UserId);
            if (user != null) _uow.Users.Remove(user);
            await _uow.SaveChangesAsync();
            return new ApiResponse<bool>(true, "Teacher deleted.", true);
        }

        private static TeacherDto ToDto(Teacher t) => new(
            t.Id, t.UserId, t.TeacherCode, t.User.FullName, t.User.Email,
            t.Department, t.Phone, t.JoinDate);
    }
}
