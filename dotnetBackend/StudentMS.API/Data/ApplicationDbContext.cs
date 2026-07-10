using Microsoft.EntityFrameworkCore;
using StudentMS.API.Models.Entities;
using StudentMS.API.Models.Enums;

namespace StudentMS.API.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

        public DbSet<User> Users => Set<User>();
        public DbSet<Student> Students => Set<Student>();
        public DbSet<Teacher> Teachers => Set<Teacher>();
        public DbSet<Exam> Exams => Set<Exam>();
        public DbSet<Result> Results => Set<Result>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<User>(e =>
            {
                e.HasIndex(u => u.Email).IsUnique();
                e.Property(u => u.Role).HasConversion<int>();
            });

            modelBuilder.Entity<Student>(e =>
            {
                e.HasOne(s => s.User).WithOne(u => u.Student)
                    .HasForeignKey<Student>(s => s.UserId).OnDelete(DeleteBehavior.Cascade);
                e.HasIndex(s => s.StudentCode).IsUnique();
            });

            modelBuilder.Entity<Teacher>(e =>
            {
                e.HasOne(t => t.User).WithOne(u => u.Teacher)
                    .HasForeignKey<Teacher>(t => t.UserId).OnDelete(DeleteBehavior.Cascade);
                e.HasIndex(t => t.TeacherCode).IsUnique();
            });

            modelBuilder.Entity<Exam>(e =>
            {
                e.HasOne(ex => ex.Teacher).WithMany(t => t.Exams)
                    .HasForeignKey(ex => ex.TeacherId).OnDelete(DeleteBehavior.Restrict);
            });

            modelBuilder.Entity<Result>(e =>
            {
                e.HasOne(r => r.Student).WithMany(s => s.Results)
                    .HasForeignKey(r => r.StudentId).OnDelete(DeleteBehavior.Cascade);
                e.HasOne(r => r.Exam).WithMany(ex => ex.Results)
                    .HasForeignKey(r => r.ExamId).OnDelete(DeleteBehavior.Restrict);
                e.HasIndex(r => new { r.StudentId, r.ExamId }).IsUnique();
            });
        }
    }
}
