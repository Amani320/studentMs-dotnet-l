using StudentMS.API.Helpers;
using StudentMS.API.Models.DTOs;
using StudentMS.API.Repositories.Interfaces;
using StudentMS.API.Services.Interfaces;

namespace StudentMS.API.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUnitOfWork _uow;
        private readonly JwtHelper _jwt;

        public AuthService(IUnitOfWork uow, JwtHelper jwt)
        {
            _uow = uow;
            _jwt = jwt;
        }

        public async Task<ApiResponse<LoginResponse>> LoginAsync(LoginRequest request)
        {
            var user = await _uow.Users.FirstOrDefaultAsync(u => u.Email == request.Email);
            if (user == null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
                return new ApiResponse<LoginResponse>(false, "Invalid email or password.");
            if (!user.IsActive)
                return new ApiResponse<LoginResponse>(false, "Account is deactivated. Contact admin.");

            var token = _jwt.GenerateToken(user);
            var response = new LoginResponse(token, user.FullName, user.Email, user.Role.ToString(), user.Id);
            return new ApiResponse<LoginResponse>(true, "Login successful.", response);
        }
    }
}
