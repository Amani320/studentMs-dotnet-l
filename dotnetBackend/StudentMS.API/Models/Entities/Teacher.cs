namespace StudentMS.API.Models.Entities
{
    public class Teacher
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string TeacherCode { get; set; } = string.Empty;
        public string Department { get; set; } = string.Empty;
        public string? Phone { get; set; }
        public DateTime JoinDate { get; set; } = DateTime.Today;
        public User User { get; set; } = null!;
        public ICollection<Exam> Exams { get; set; } = new List<Exam>();
    }
}
