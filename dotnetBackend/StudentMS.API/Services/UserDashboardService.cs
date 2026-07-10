using Microsoft.EntityFrameworkCore;
using StudentMS.API.Data;
using StudentMS.API.Models.DTOs;
using StudentMS.API.Repositories.Interfaces;
using StudentMS.API.Services.Interfaces;

namespace StudentMS.API.Services
{
    public class UserService : IUserService
    {
        private readonly IUnitOfWork _uow;

        public UserService(IUnitOfWork uow) => _uow = uow;

        public async Task<ApiResponse<IEnumerable<UserDto>>> GetAllUsersAsync()
        {
            var users = await _uow.Users.GetAllAsync();
            var dtos = users.Select(u => new UserDto(u.Id, u.FullName, u.Email,
                u.Role.ToString(), u.IsActive, u.CreatedAt));
            return new ApiResponse<IEnumerable<UserDto>>(true, "Success", dtos);
        }

        public async Task<ApiResponse<UserDto>> GetUserByIdAsync(int id)
        {
            var u = await _uow.Users.GetByIdAsync(id);
            if (u == null) return new ApiResponse<UserDto>(false, "User not found.");
            return new ApiResponse<UserDto>(true, "Success",
                new UserDto(u.Id, u.FullName, u.Email, u.Role.ToString(), u.IsActive, u.CreatedAt));
        }

        public async Task<ApiResponse<UserDto>> UpdateUserAsync(int id, UpdateUserRequest req)
        {
            var u = await _uow.Users.GetByIdAsync(id);
            if (u == null) return new ApiResponse<UserDto>(false, "User not found.");
            u.FullName = req.FullName;
            u.Email = req.Email;
            u.IsActive = req.IsActive;
            await _uow.SaveChangesAsync();
            return new ApiResponse<UserDto>(true, "User updated.",
                new UserDto(u.Id, u.FullName, u.Email, u.Role.ToString(), u.IsActive, u.CreatedAt));
        }

        public async Task<ApiResponse<bool>> DeleteUserAsync(int id)
        {
            var u = await _uow.Users.GetByIdAsync(id);
            if (u == null) return new ApiResponse<bool>(false, "User not found.");
            _uow.Users.Remove(u);
            await _uow.SaveChangesAsync();
            return new ApiResponse<bool>(true, "User deleted.", true);
        }

        public async Task<ApiResponse<bool>> ToggleUserStatusAsync(int id)
        {
            var u = await _uow.Users.GetByIdAsync(id);
            if (u == null) return new ApiResponse<bool>(false, "User not found.");
            u.IsActive = !u.IsActive;
            await _uow.SaveChangesAsync();
            return new ApiResponse<bool>(true, $"User {(u.IsActive ? "activated" : "deactivated")}.", true);
        }
    }

    public class DashboardService : IDashboardService
    {
        private readonly IUnitOfWork _uow;

        public DashboardService(IUnitOfWork uow) => _uow = uow;

        public async Task<ApiResponse<DashboardStats>> GetStatsAsync()
        {
            var totalStudents = await _uow.Students.CountAsync();
            var totalTeachers = await _uow.Teachers.CountAsync();
            var totalExams = await _uow.Exams.CountAsync();
            var allResults = await _uow.Results.GetAllAsync();
            var resultList = allResults.ToList();

            // Need exam data for pass/fail — count via simple heuristic
            var stats = new DashboardStats(
                totalStudents, totalTeachers, totalExams,
                resultList.Count, 0, 0);
            return new ApiResponse<DashboardStats>(true, "Success", stats);
        }
    }
}
