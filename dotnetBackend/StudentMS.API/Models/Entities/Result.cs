namespace StudentMS.API.Models.Entities
{
    public class Result
    {
        public int Id { get; set; }
        public int StudentId { get; set; }
        public int ExamId { get; set; }
        public int MarksObtained { get; set; }
        public string? Remarks { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }
        public Student Student { get; set; } = null!;
        public Exam Exam { get; set; } = null!;
    }
}
