namespace StudentMS.API.Models.Entities
{
    public class Exam
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Subject { get; set; } = string.Empty;
        public string? Description { get; set; }
        public DateTime ExamDate { get; set; }
        public int TotalMarks { get; set; }
        public int PassingMarks { get; set; }
        public int TeacherId { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public Teacher Teacher { get; set; } = null!;
        public ICollection<Result> Results { get; set; } = new List<Result>();
    }
}
