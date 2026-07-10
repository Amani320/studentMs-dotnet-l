using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace StudentMS.API.Migrations
{
    public partial class InitialCreate : Migration
    {
        protected override void Up(MigrationBuilder m)
        {
            m.CreateTable("Users", t => new
            {
                Id = t.Column<int>(nullable: false).Annotation("SqlServer:Identity", "1, 1"),
                FullName = t.Column<string>(maxLength: 200, nullable: false),
                Email = t.Column<string>(maxLength: 256, nullable: false),
                PasswordHash = t.Column<string>(nullable: false),
                Role = t.Column<int>(nullable: false),
                IsActive = t.Column<bool>(nullable: false, defaultValue: true),
                CreatedAt = t.Column<DateTime>(nullable: false)
            }, constraints: t => t.PrimaryKey("PK_Users", x => x.Id));

            m.CreateTable("Students", t => new
            {
                Id = t.Column<int>(nullable: false).Annotation("SqlServer:Identity", "1, 1"),
                UserId = t.Column<int>(nullable: false),
                StudentCode = t.Column<string>(maxLength: 20, nullable: false),
                Course = t.Column<string>(maxLength: 200, nullable: false),
                Phone = t.Column<string>(nullable: true),
                EnrollmentDate = t.Column<DateTime>(nullable: false),
                Address = t.Column<string>(nullable: true),
                DateOfBirth = t.Column<DateTime>(nullable: true)
            }, constraints: t =>
            {
                t.PrimaryKey("PK_Students", x => x.Id);
                t.ForeignKey("FK_Students_Users_UserId", x => x.UserId, "Users", "Id", onDelete: ReferentialAction.Cascade);
            });

            m.CreateTable("Teachers", t => new
            {
                Id = t.Column<int>(nullable: false).Annotation("SqlServer:Identity", "1, 1"),
                UserId = t.Column<int>(nullable: false),
                TeacherCode = t.Column<string>(maxLength: 20, nullable: false),
                Department = t.Column<string>(maxLength: 200, nullable: false),
                Phone = t.Column<string>(nullable: true),
                JoinDate = t.Column<DateTime>(nullable: false)
            }, constraints: t =>
            {
                t.PrimaryKey("PK_Teachers", x => x.Id);
                t.ForeignKey("FK_Teachers_Users_UserId", x => x.UserId, "Users", "Id", onDelete: ReferentialAction.Cascade);
            });

            m.CreateTable("Exams", t => new
            {
                Id = t.Column<int>(nullable: false).Annotation("SqlServer:Identity", "1, 1"),
                Title = t.Column<string>(maxLength: 300, nullable: false),
                Subject = t.Column<string>(maxLength: 200, nullable: false),
                Description = t.Column<string>(nullable: true),
                ExamDate = t.Column<DateTime>(nullable: false),
                TotalMarks = t.Column<int>(nullable: false),
                PassingMarks = t.Column<int>(nullable: false),
                TeacherId = t.Column<int>(nullable: false),
                CreatedAt = t.Column<DateTime>(nullable: false)
            }, constraints: t =>
            {
                t.PrimaryKey("PK_Exams", x => x.Id);
                t.ForeignKey("FK_Exams_Teachers_TeacherId", x => x.TeacherId, "Teachers", "Id", onDelete: ReferentialAction.Restrict);
            });

            m.CreateTable("Results", t => new
            {
                Id = t.Column<int>(nullable: false).Annotation("SqlServer:Identity", "1, 1"),
                StudentId = t.Column<int>(nullable: false),
                ExamId = t.Column<int>(nullable: false),
                MarksObtained = t.Column<int>(nullable: false),
                Remarks = t.Column<string>(nullable: true),
                CreatedAt = t.Column<DateTime>(nullable: false),
                UpdatedAt = t.Column<DateTime>(nullable: true)
            }, constraints: t =>
            {
                t.PrimaryKey("PK_Results", x => x.Id);
                t.ForeignKey("FK_Results_Students_StudentId", x => x.StudentId, "Students", "Id", onDelete: ReferentialAction.Cascade);
                t.ForeignKey("FK_Results_Exams_ExamId", x => x.ExamId, "Exams", "Id", onDelete: ReferentialAction.Restrict);
            });

            m.CreateIndex("IX_Users_Email", "Users", "Email", unique: true);
            m.CreateIndex("IX_Students_UserId", "Students", "UserId", unique: true);
            m.CreateIndex("IX_Students_StudentCode", "Students", "StudentCode", unique: true);
            m.CreateIndex("IX_Teachers_UserId", "Teachers", "UserId", unique: true);
            m.CreateIndex("IX_Teachers_TeacherCode", "Teachers", "TeacherCode", unique: true);
            m.CreateIndex("IX_Exams_TeacherId", "Exams", "TeacherId");
            m.CreateIndex("IX_Results_StudentId", "Results", "StudentId");
            m.CreateIndex("IX_Results_ExamId", "Results", "ExamId");
            m.CreateIndex("IX_Results_StudentId_ExamId", "Results", new[] { "StudentId", "ExamId" }, unique: true);

            // Seed admin
            m.InsertData("Users", new[] { "Id","FullName","Email","PasswordHash","Role","IsActive","CreatedAt" },
                new object[] { 1, "System Admin", "admin@sms.com",
                    "$2a$11$K5Uw1eSA5J8fKqWuVvvuCOQh6e5jCq0dYI1/1AuAbCU9.YJnZ1Hqq",
                    1, true, new DateTime(2026,1,1,0,0,0,DateTimeKind.Utc) });
        }

        protected override void Down(MigrationBuilder m)
        {
            m.DropTable("Results");
            m.DropTable("Exams");
            m.DropTable("Students");
            m.DropTable("Teachers");
            m.DropTable("Users");
        }
    }
}
