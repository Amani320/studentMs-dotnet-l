namespace StudentMS.API.Models.Entities
{
    public class Student
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string StudentCode { get; set; } = string.Empty;
        public string Course { get; set; } = string.Empty;
        public string? Phone { get; set; }
        public DateTime EnrollmentDate { get; set; } = DateTime.Today;
        public string? Address { get; set; }
        public DateTime? DateOfBirth { get; set; }
        public User User { get; set; } = null!;
        public ICollection<Result> Results { get; set; } = new List<Result>();
    }
}
