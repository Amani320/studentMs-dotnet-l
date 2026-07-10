using StudentMS.API.Data;
using StudentMS.API.Models.Entities;
using StudentMS.API.Repositories.Interfaces;

namespace StudentMS.API.Repositories
{
    public class UnitOfWork : IUnitOfWork
    {
        private readonly ApplicationDbContext _ctx;
        public IRepository<User> Users { get; }
        public IRepository<Student> Students { get; }
        public IRepository<Teacher> Teachers { get; }
        public IRepository<Exam> Exams { get; }
        public IRepository<Result> Results { get; }

        public UnitOfWork(ApplicationDbContext ctx)
        {
            _ctx = ctx;
            Users = new Repository<User>(ctx);
            Students = new Repository<Student>(ctx);
            Teachers = new Repository<Teacher>(ctx);
            Exams = new Repository<Exam>(ctx);
            Results = new Repository<Result>(ctx);
        }

        public async Task<int> SaveChangesAsync() => await _ctx.SaveChangesAsync();
        public void Dispose() => _ctx.Dispose();
    }
}
