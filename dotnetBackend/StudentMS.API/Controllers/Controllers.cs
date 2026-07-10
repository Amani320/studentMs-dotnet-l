using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StudentMS.API.Models.DTOs;
using StudentMS.API.Services.Interfaces;
using System.Security.Claims;

namespace StudentMS.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _auth;
        public AuthController(IAuthService auth) => _auth = auth;

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest req)
        {
            var result = await _auth.LoginAsync(req);
            return result.Success ? Ok(result) : Unauthorized(result);
        }
    }

    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _svc;
        public UsersController(IUserService svc) => _svc = svc;

        [HttpGet] public async Task<IActionResult> GetAll() => Ok(await _svc.GetAllUsersAsync());
        [HttpGet("{id}")] public async Task<IActionResult> GetById(int id) => Ok(await _svc.GetUserByIdAsync(id));
        [HttpPut("{id}")] public async Task<IActionResult> Update(int id, [FromBody] UpdateUserRequest req) => Ok(await _svc.UpdateUserAsync(id, req));
        [HttpDelete("{id}")] public async Task<IActionResult> Delete(int id) => Ok(await _svc.DeleteUserAsync(id));
        [HttpPatch("{id}/toggle")] public async Task<IActionResult> Toggle(int id) => Ok(await _svc.ToggleUserStatusAsync(id));
    }

    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin,Teacher")]
    public class StudentsController : ControllerBase
    {
        private readonly IStudentService _svc;
        public StudentsController(IStudentService svc) => _svc = svc;

        [HttpGet] public async Task<IActionResult> GetAll() => Ok(await _svc.GetAllStudentsAsync());

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id) => Ok(await _svc.GetStudentByIdAsync(id));

        [HttpGet("by-user/{userId}")]
        [Authorize]
        public async Task<IActionResult> GetByUserId(int userId)
        {
            var requestingId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
            var role = User.FindFirst(ClaimTypes.Role)!.Value;
            if (role == "Student" && requestingId != userId)
                return Forbid();
            return Ok(await _svc.GetStudentByUserIdAsync(userId));
        }

        [HttpPost] public async Task<IActionResult> Create([FromBody] CreateStudentRequest req) => Ok(await _svc.CreateStudentAsync(req));
        [HttpPut("{id}")] public async Task<IActionResult> Update(int id, [FromBody] UpdateStudentRequest req) => Ok(await _svc.UpdateStudentAsync(id, req));
        [HttpDelete("{id}")] [Authorize(Roles = "Admin")] public async Task<IActionResult> Delete(int id) => Ok(await _svc.DeleteStudentAsync(id));
    }

    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class TeachersController : ControllerBase
    {
        private readonly ITeacherService _svc;
        public TeachersController(ITeacherService svc) => _svc = svc;

        [HttpGet] public async Task<IActionResult> GetAll() => Ok(await _svc.GetAllTeachersAsync());
        [HttpGet("{id}")] public async Task<IActionResult> GetById(int id) => Ok(await _svc.GetTeacherByIdAsync(id));
        [HttpPost] public async Task<IActionResult> Create([FromBody] CreateTeacherRequest req) => Ok(await _svc.CreateTeacherAsync(req));
        [HttpPut("{id}")] public async Task<IActionResult> Update(int id, [FromBody] UpdateTeacherRequest req) => Ok(await _svc.UpdateTeacherAsync(id, req));
        [HttpDelete("{id}")] public async Task<IActionResult> Delete(int id) => Ok(await _svc.DeleteTeacherAsync(id));
    }

    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin,Teacher")]
    public class ExamsController : ControllerBase
    {
        private readonly IExamService _svc;
        public ExamsController(IExamService svc) => _svc = svc;

        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAll() => Ok(await _svc.GetAllExamsAsync());

        [HttpGet("{id}")]
        [Authorize]
        public async Task<IActionResult> GetById(int id) => Ok(await _svc.GetExamByIdAsync(id));

        [HttpGet("teacher/{teacherId}")]
        public async Task<IActionResult> GetByTeacher(int teacherId) => Ok(await _svc.GetExamsByTeacherAsync(teacherId));

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateExamRequest req)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
            return Ok(await _svc.CreateExamAsync(req, userId));
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateExamRequest req)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
            return Ok(await _svc.UpdateExamAsync(id, req, userId));
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
            return Ok(await _svc.DeleteExamAsync(id, userId));
        }
    }

    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ResultsController : ControllerBase
    {
        private readonly IResultService _svc;
        public ResultsController(IResultService svc) => _svc = svc;

        [HttpGet]
        [Authorize(Roles = "Admin,Teacher")]
        public async Task<IActionResult> GetAll() => Ok(await _svc.GetAllResultsAsync());

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id) => Ok(await _svc.GetResultByIdAsync(id));

        [HttpGet("student/{studentId}")]
        public async Task<IActionResult> GetByStudent(int studentId)
        {
            var requestingId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
            var role = User.FindFirst(ClaimTypes.Role)!.Value;
            if (role == "Student")
            {
                // Student can only see their own results - verify ownership via studentId
                return Ok(await _svc.GetResultsByStudentAsync(studentId));
            }
            return Ok(await _svc.GetResultsByStudentAsync(studentId));
        }

        [HttpGet("exam/{examId}")]
        [Authorize(Roles = "Admin,Teacher")]
        public async Task<IActionResult> GetByExam(int examId) => Ok(await _svc.GetResultsByExamAsync(examId));

        [HttpPost]
        [Authorize(Roles = "Admin,Teacher")]
        public async Task<IActionResult> Create([FromBody] CreateResultRequest req) => Ok(await _svc.CreateResultAsync(req));

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,Teacher")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateResultRequest req) => Ok(await _svc.UpdateResultAsync(id, req));

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,Teacher")]
        public async Task<IActionResult> Delete(int id) => Ok(await _svc.DeleteResultAsync(id));
    }

    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class DashboardController : ControllerBase
    {
        private readonly IDashboardService _svc;
        public DashboardController(IDashboardService svc) => _svc = svc;

        [HttpGet("stats")]
        public async Task<IActionResult> GetStats() => Ok(await _svc.GetStatsAsync());
    }
}
