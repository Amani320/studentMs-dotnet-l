using Microsoft.EntityFrameworkCore;
using StudentMS.API.Data;
using StudentMS.API.Models.DTOs;
using StudentMS.API.Models.Entities;
using StudentMS.API.Repositories.Interfaces;
using StudentMS.API.Services.Interfaces;

namespace StudentMS.API.Services
{
    public class ExamService : IExamService
    {
        private readonly IUnitOfWork _uow;
        private readonly ApplicationDbContext _ctx;

        public ExamService(IUnitOfWork uow, ApplicationDbContext ctx) { _uow = uow; _ctx = ctx; }

        public async Task<ApiResponse<IEnumerable<ExamDto>>> GetAllExamsAsync()
        {
            var exams = await _ctx.Exams.Include(e => e.Teacher).ThenInclude(t => t.User)
                .OrderByDescending(e => e.ExamDate).Select(e => ToDto(e)).ToListAsync();
            return new ApiResponse<IEnumerable<ExamDto>>(true, "Success", exams);
        }

        public async Task<ApiResponse<ExamDto>> GetExamByIdAsync(int id)
        {
            var e = await _ctx.Exams.Include(e => e.Teacher).ThenInclude(t => t.User)
                .FirstOrDefaultAsync(e => e.Id == id);
            if (e == null) return new ApiResponse<ExamDto>(false, "Exam not found.");
            return new ApiResponse<ExamDto>(true, "Success", ToDto(e));
        }

        public async Task<ApiResponse<IEnumerable<ExamDto>>> GetExamsByTeacherAsync(int teacherId)
        {
            var exams = await _ctx.Exams.Include(e => e.Teacher).ThenInclude(t => t.User)
                .Where(e => e.TeacherId == teacherId)
                .OrderByDescending(e => e.ExamDate).Select(e => ToDto(e)).ToListAsync();
            return new ApiResponse<IEnumerable<ExamDto>>(true, "Success", exams);
        }

        public async Task<ApiResponse<ExamDto>> CreateExamAsync(CreateExamRequest req, int teacherId)
        {
            var teacher = await _ctx.Teachers.Include(t => t.User)
                .FirstOrDefaultAsync(t => t.UserId == teacherId);
            if (teacher == null) return new ApiResponse<ExamDto>(false, "Teacher profile not found.");

            var exam = new Exam
            {
                Title = req.Title, Subject = req.Subject, Description = req.Description,
                ExamDate = req.ExamDate, TotalMarks = req.TotalMarks,
                PassingMarks = req.PassingMarks, TeacherId = teacher.Id
            };
            await _uow.Exams.AddAsync(exam);
            await _uow.SaveChangesAsync();
            exam.Teacher = teacher;
            return new ApiResponse<ExamDto>(true, "Exam created.", ToDto(exam));
        }

        public async Task<ApiResponse<ExamDto>> UpdateExamAsync(int id, UpdateExamRequest req, int teacherId)
        {
            var exam = await _ctx.Exams.Include(e => e.Teacher).ThenInclude(t => t.User)
                .FirstOrDefaultAsync(e => e.Id == id);
            if (exam == null) return new ApiResponse<ExamDto>(false, "Exam not found.");

            exam.Title = req.Title; exam.Subject = req.Subject;
            exam.Description = req.Description; exam.ExamDate = req.ExamDate;
            exam.TotalMarks = req.TotalMarks; exam.PassingMarks = req.PassingMarks;
            await _uow.SaveChangesAsync();
            return new ApiResponse<ExamDto>(true, "Exam updated.", ToDto(exam));
        }

        public async Task<ApiResponse<bool>> DeleteExamAsync(int id, int teacherId)
        {
            var exam = await _uow.Exams.GetByIdAsync(id);
            if (exam == null) return new ApiResponse<bool>(false, "Exam not found.");
            _uow.Exams.Remove(exam);
            await _uow.SaveChangesAsync();
            return new ApiResponse<bool>(true, "Exam deleted.", true);
        }

        private static ExamDto ToDto(Exam e) => new(
            e.Id, e.Title, e.Subject, e.Description, e.ExamDate,
            e.TotalMarks, e.PassingMarks, e.TeacherId,
            e.Teacher?.User?.FullName ?? "", e.CreatedAt);
    }

    public class ResultService : IResultService
    {
        private readonly IUnitOfWork _uow;
        private readonly ApplicationDbContext _ctx;

        public ResultService(IUnitOfWork uow, ApplicationDbContext ctx) { _uow = uow; _ctx = ctx; }

        private IQueryable<Result> BaseQuery() => _ctx.Results
            .Include(r => r.Student).ThenInclude(s => s.User)
            .Include(r => r.Exam);

        public async Task<ApiResponse<IEnumerable<ResultDto>>> GetAllResultsAsync()
        {
            var results = await BaseQuery().OrderByDescending(r => r.CreatedAt)
                .Select(r => ToDto(r)).ToListAsync();
            return new ApiResponse<IEnumerable<ResultDto>>(true, "Success", results);
        }

        public async Task<ApiResponse<ResultDto>> GetResultByIdAsync(int id)
        {
            var r = await BaseQuery().FirstOrDefaultAsync(r => r.Id == id);
            if (r == null) return new ApiResponse<ResultDto>(false, "Result not found.");
            return new ApiResponse<ResultDto>(true, "Success", ToDto(r));
        }

        public async Task<ApiResponse<IEnumerable<ResultDto>>> GetResultsByStudentAsync(int studentId)
        {
            var results = await BaseQuery().Where(r => r.StudentId == studentId)
                .OrderByDescending(r => r.CreatedAt).Select(r => ToDto(r)).ToListAsync();
            return new ApiResponse<IEnumerable<ResultDto>>(true, "Success", results);
        }

        public async Task<ApiResponse<IEnumerable<ResultDto>>> GetResultsByExamAsync(int examId)
        {
            var results = await BaseQuery().Where(r => r.ExamId == examId)
                .OrderByDescending(r => r.MarksObtained).Select(r => ToDto(r)).ToListAsync();
            return new ApiResponse<IEnumerable<ResultDto>>(true, "Success", results);
        }

        public async Task<ApiResponse<ResultDto>> CreateResultAsync(CreateResultRequest req)
        {
            var exists = await _uow.Results.FirstOrDefaultAsync(
                r => r.StudentId == req.StudentId && r.ExamId == req.ExamId);
            if (exists != null) return new ApiResponse<ResultDto>(false, "Result already exists for this student/exam.");

            var exam = await _uow.Exams.GetByIdAsync(req.ExamId);
            if (exam == null) return new ApiResponse<ResultDto>(false, "Exam not found.");
            if (req.MarksObtained > exam.TotalMarks)
                return new ApiResponse<ResultDto>(false, $"Marks cannot exceed total marks ({exam.TotalMarks}).");

            var result = new Result
            {
                StudentId = req.StudentId, ExamId = req.ExamId,
                MarksObtained = req.MarksObtained, Remarks = req.Remarks
            };
            await _uow.Results.AddAsync(result);
            await _uow.SaveChangesAsync();

            var full = await BaseQuery().FirstOrDefaultAsync(r => r.Id == result.Id);
            return new ApiResponse<ResultDto>(true, "Result added.", ToDto(full!));
        }

        public async Task<ApiResponse<ResultDto>> UpdateResultAsync(int id, UpdateResultRequest req)
        {
            var r = await BaseQuery().FirstOrDefaultAsync(r => r.Id == id);
            if (r == null) return new ApiResponse<ResultDto>(false, "Result not found.");
            if (req.MarksObtained > r.Exam.TotalMarks)
                return new ApiResponse<ResultDto>(false, $"Marks cannot exceed {r.Exam.TotalMarks}.");

            r.MarksObtained = req.MarksObtained;
            r.Remarks = req.Remarks;
            r.UpdatedAt = DateTime.UtcNow;
            await _uow.SaveChangesAsync();
            return new ApiResponse<ResultDto>(true, "Result updated.", ToDto(r));
        }

        public async Task<ApiResponse<bool>> DeleteResultAsync(int id)
        {
            var r = await _uow.Results.GetByIdAsync(id);
            if (r == null) return new ApiResponse<bool>(false, "Result not found.");
            _uow.Results.Remove(r);
            await _uow.SaveChangesAsync();
            return new ApiResponse<bool>(true, "Result deleted.", true);
        }

        private static ResultDto ToDto(Result r)
        {
            double pct = r.Exam.TotalMarks > 0 ? Math.Round((double)r.MarksObtained / r.Exam.TotalMarks * 100, 2) : 0;
            string grade = pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B" : pct >= 60 ? "C" : pct >= 50 ? "D" : "F";
            bool passed = r.MarksObtained >= r.Exam.PassingMarks;
            return new ResultDto(r.Id, r.StudentId, r.Student.User.FullName, r.Student.StudentCode,
                r.ExamId, r.Exam.Title, r.Exam.Subject, r.MarksObtained, r.Exam.TotalMarks,
                r.Exam.PassingMarks, pct, grade, passed, r.Remarks, r.CreatedAt);
        }
    }
}
