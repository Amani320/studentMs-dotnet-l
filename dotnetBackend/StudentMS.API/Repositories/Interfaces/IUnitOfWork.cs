using StudentMS.API.Models.Entities;

namespace StudentMS.API.Repositories.Interfaces
{
    public interface IUnitOfWork : IDisposable
    {
        IRepository<User> Users { get; }
        IRepository<Student> Students { get; }
        IRepository<Teacher> Teachers { get; }
        IRepository<Exam> Exams { get; }
        IRepository<Result> Results { get; }
        Task<int> SaveChangesAsync();
    }
}
