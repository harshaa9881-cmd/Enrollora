using Enrollora.Api.DTOs;
using Enrollora.Api.Models;
using Enrollora.Api.Repositories;
using Enrollora.Api.Services;
using Moq;

namespace Enrollora.Api.Tests.Services;

public class CourseServiceTests
{
    [Fact]
    public async Task CreateAsync_ShouldCreateCourseAndReturnResponse()
    {
        var courses = new Mock<IRepository<Course>>();
        var enrollments = new Mock<IRepository<Enrollment>>();

        Course? addedCourse = null;

        courses
            .Setup(repository => repository.AddAsync(
                It.IsAny<Course>(),
                It.IsAny<CancellationToken>()))
            .Callback<Course, CancellationToken>((course, _) =>
            {
                course.CourseId = 1;
                addedCourse = course;
            })
            .Returns(Task.CompletedTask);

        courses
            .Setup(repository => repository.SaveChangesAsync(
                It.IsAny<CancellationToken>()))
            .ReturnsAsync(1);

        var service = new CourseService(
            courses.Object,
            enrollments.Object);

        var request = new SaveCourseRequest
        {
            CourseName = "  C# Backend Development  ",
            Duration = "  8 weeks  ",
            Fees = 1500,
            Capacity = 25,
            IsActive = true
        };

        var result = await service.CreateAsync(
            request,
            CancellationToken.None);

        Assert.NotNull(addedCourse);
        Assert.Equal(1, addedCourse!.CourseId);
        Assert.Equal("C# Backend Development", addedCourse.CourseName);
        Assert.Equal("8 weeks", addedCourse.Duration);
        Assert.Equal(1500, addedCourse.Fees);
        Assert.Equal(25, addedCourse.Capacity);
        Assert.True(addedCourse.IsActive);

        Assert.Equal(1, result.CourseId);
        Assert.Equal("C# Backend Development", result.CourseName);
        Assert.Equal("8 weeks", result.Duration);
        Assert.Equal(1500, result.Fees);
        Assert.Equal(25, result.Capacity);
        Assert.Equal(0, result.EnrolledCount);
        Assert.Equal(25, result.AvailableSeats);
        Assert.True(result.IsActive);

        courses.Verify(
            repository => repository.AddAsync(
                It.IsAny<Course>(),
                It.IsAny<CancellationToken>()),
            Times.Once);

        courses.Verify(
            repository => repository.SaveChangesAsync(
                It.IsAny<CancellationToken>()),
            Times.Once);
    }
}