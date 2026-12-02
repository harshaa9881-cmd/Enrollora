using Enrollora.Api.Controllers;
using Enrollora.Api.DTOs;
using Enrollora.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Moq;

namespace Enrollora.Api.Tests.Controllers;

public class CoursesControllerTests
{
    [Fact]
    public async Task Create_ShouldReturnCreatedAtAction()
    {
        var service = new Mock<ICourseService>();
        var request = new SaveCourseRequest
        {
            CourseName = "C# Backend Development",
            Duration = "8 weeks",
            Fees = 1500,
            Capacity = 25,
            IsActive = true
        };
        var expected = new CourseResponse(
            1,
            request.CourseName,
            request.Duration,
            request.Fees,
            request.Capacity,
            0,
            request.Capacity,
            request.IsActive);

        service
            .Setup(x => x.CreateAsync(request, It.IsAny<CancellationToken>()))
            .ReturnsAsync(expected);

        var controller = new CoursesController(service.Object);

        var result = await controller.Create(request, CancellationToken.None);

        var createdResult = Assert.IsType<CreatedAtActionResult>(result);

        Assert.Equal(nameof(CoursesController.GetById), createdResult.ActionName);
        Assert.Equal(1, createdResult.RouteValues!["id"]);
        Assert.Same(expected, createdResult.Value);

        service.Verify(
            x => x.CreateAsync(request, It.IsAny<CancellationToken>()),
            Times.Once);
    }
}