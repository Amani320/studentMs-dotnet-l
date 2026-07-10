using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;
using StudentMS.API.Data;

#nullable disable
namespace StudentMS.API.Migrations
{
    [DbContext(typeof(ApplicationDbContext))]
    partial class ApplicationDbContextModelSnapshot : ModelSnapshot
    {
        protected override void BuildModel(ModelBuilder modelBuilder)
        {
#pragma warning disable 612, 618
            modelBuilder
                .HasAnnotation("ProductVersion", "8.0.0")
                .HasAnnotation("Relational:MaxIdentifierLength", 128);

            SqlServerModelBuilderExtensions.UseIdentityColumns(modelBuilder);

            modelBuilder.Entity("StudentMS.API.Models.Entities.User", b =>
            {
                b.Property<int>("Id").ValueGeneratedOnAdd().HasColumnType("int");
                SqlServerPropertyBuilderExtensions.UseIdentityColumn(b.Property<int>("Id"));
                b.Property<DateTime>("CreatedAt").HasColumnType("datetime2");
                b.Property<string>("Email").IsRequired().HasMaxLength(256).HasColumnType("nvarchar(256)");
                b.Property<string>("FullName").IsRequired().HasMaxLength(200).HasColumnType("nvarchar(200)");
                b.Property<bool>("IsActive").HasColumnType("bit");
                b.Property<string>("PasswordHash").IsRequired().HasColumnType("nvarchar(max)");
                b.Property<int>("Role").HasColumnType("int");
                b.HasKey("Id");
                b.HasIndex("Email").IsUnique();
                b.ToTable("Users");
                b.HasData(new { Id = 1, FullName = "System Admin", Email = "admin@sms.com",
                    PasswordHash = "$2a$11$K5Uw1eSA5J8fKqWuVvvuCOQh6e5jCq0dYI1/1AuAbCU9.YJnZ1Hqq",
                    Role = 1, IsActive = true, CreatedAt = new DateTime(2026,1,1,0,0,0,DateTimeKind.Utc) });
            });

            modelBuilder.Entity("StudentMS.API.Models.Entities.Student", b =>
            {
                b.Property<int>("Id").ValueGeneratedOnAdd().HasColumnType("int");
                SqlServerPropertyBuilderExtensions.UseIdentityColumn(b.Property<int>("Id"));
                b.Property<string>("Address").HasColumnType("nvarchar(max)");
                b.Property<string>("Course").IsRequired().HasMaxLength(200).HasColumnType("nvarchar(200)");
                b.Property<DateTime?>("DateOfBirth").HasColumnType("datetime2");
                b.Property<DateTime>("EnrollmentDate").HasColumnType("datetime2");
                b.Property<string>("Phone").HasColumnType("nvarchar(max)");
                b.Property<string>("StudentCode").IsRequired().HasMaxLength(20).HasColumnType("nvarchar(20)");
                b.Property<int>("UserId").HasColumnType("int");
                b.HasKey("Id");
                b.HasIndex("StudentCode").IsUnique();
                b.HasIndex("UserId").IsUnique();
                b.ToTable("Students");
            });

            modelBuilder.Entity("StudentMS.API.Models.Entities.Teacher", b =>
            {
                b.Property<int>("Id").ValueGeneratedOnAdd().HasColumnType("int");
                SqlServerPropertyBuilderExtensions.UseIdentityColumn(b.Property<int>("Id"));
                b.Property<string>("Department").IsRequired().HasMaxLength(200).HasColumnType("nvarchar(200)");
                b.Property<DateTime>("JoinDate").HasColumnType("datetime2");
                b.Property<string>("Phone").HasColumnType("nvarchar(max)");
                b.Property<string>("TeacherCode").IsRequired().HasMaxLength(20).HasColumnType("nvarchar(20)");
                b.Property<int>("UserId").HasColumnType("int");
                b.HasKey("Id");
                b.HasIndex("TeacherCode").IsUnique();
                b.HasIndex("UserId").IsUnique();
                b.ToTable("Teachers");
            });

            modelBuilder.Entity("StudentMS.API.Models.Entities.Exam", b =>
            {
                b.Property<int>("Id").ValueGeneratedOnAdd().HasColumnType("int");
                SqlServerPropertyBuilderExtensions.UseIdentityColumn(b.Property<int>("Id"));
                b.Property<DateTime>("CreatedAt").HasColumnType("datetime2");
                b.Property<string>("Description").HasColumnType("nvarchar(max)");
                b.Property<DateTime>("ExamDate").HasColumnType("datetime2");
                b.Property<int>("PassingMarks").HasColumnType("int");
                b.Property<string>("Subject").IsRequired().HasMaxLength(200).HasColumnType("nvarchar(200)");
                b.Property<int>("TeacherId").HasColumnType("int");
                b.Property<string>("Title").IsRequired().HasMaxLength(300).HasColumnType("nvarchar(300)");
                b.Property<int>("TotalMarks").HasColumnType("int");
                b.HasKey("Id");
                b.HasIndex("TeacherId");
                b.ToTable("Exams");
            });

            modelBuilder.Entity("StudentMS.API.Models.Entities.Result", b =>
            {
                b.Property<int>("Id").ValueGeneratedOnAdd().HasColumnType("int");
                SqlServerPropertyBuilderExtensions.UseIdentityColumn(b.Property<int>("Id"));
                b.Property<DateTime>("CreatedAt").HasColumnType("datetime2");
                b.Property<int>("ExamId").HasColumnType("int");
                b.Property<int>("MarksObtained").HasColumnType("int");
                b.Property<string>("Remarks").HasColumnType("nvarchar(max)");
                b.Property<int>("StudentId").HasColumnType("int");
                b.Property<DateTime?>("UpdatedAt").HasColumnType("datetime2");
                b.HasKey("Id");
                b.HasIndex("ExamId");
                b.HasIndex("StudentId");
                b.HasIndex(new[] { "StudentId", "ExamId" }).IsUnique();
                b.ToTable("Results");
            });

            modelBuilder.Entity("StudentMS.API.Models.Entities.Student", b =>
            {
                b.HasOne("StudentMS.API.Models.Entities.User", "User")
                    .WithOne("Student").HasForeignKey("StudentMS.API.Models.Entities.Student", "UserId")
                    .OnDelete(DeleteBehavior.Cascade).IsRequired();
            });

            modelBuilder.Entity("StudentMS.API.Models.Entities.Teacher", b =>
            {
                b.HasOne("StudentMS.API.Models.Entities.User", "User")
                    .WithOne("Teacher").HasForeignKey("StudentMS.API.Models.Entities.Teacher", "UserId")
                    .OnDelete(DeleteBehavior.Cascade).IsRequired();
            });

            modelBuilder.Entity("StudentMS.API.Models.Entities.Exam", b =>
            {
                b.HasOne("StudentMS.API.Models.Entities.Teacher", "Teacher")
                    .WithMany("Exams").HasForeignKey("TeacherId")
                    .OnDelete(DeleteBehavior.Restrict).IsRequired();
            });

            modelBuilder.Entity("StudentMS.API.Models.Entities.Result", b =>
            {
                b.HasOne("StudentMS.API.Models.Entities.Exam", "Exam")
                    .WithMany("Results").HasForeignKey("ExamId")
                    .OnDelete(DeleteBehavior.Restrict).IsRequired();
                b.HasOne("StudentMS.API.Models.Entities.Student", "Student")
                    .WithMany("Results").HasForeignKey("StudentId")
                    .OnDelete(DeleteBehavior.Cascade).IsRequired();
            });
#pragma warning restore 612, 618
        }
    }
}
