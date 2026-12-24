using System.Reflection;
using EventBookingApi.Middleware;
using EventBookingApi.Models;
using EventBookingApi.Profiles;
using EventBookingApi.Services;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.OpenApi;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddAutoMapper(
    cfg =>
    {
        cfg.LicenseKey = builder.Configuration["AutoMapper:LicenseKey"];
    },
    typeof(MappingProfile)
);
builder.Services.AddSingleton<InMemoryStore>();
builder.Services.AddSingleton<ITourService, TourService>();
builder.Services.AddSingleton<ICustomerService, CustomerService>();
builder.Services.AddSingleton<IBookingService, BookingService>();
builder.Services.AddSingleton<IPasswordHasher<Customer>, PasswordHasher<Customer>>();
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc(
        "v1",
        new OpenApiInfo
        {
            Title = "Tour Booking API",
            Version = "v1",
            Description =
                "An API for managing tours, customers, and bookings. "
                + "Controller endpoints require an X-API-KEY header.",
        }
    );

    options.AddSecurityDefinition(
        "ApiKey",
        new OpenApiSecurityScheme
        {
            Type = SecuritySchemeType.ApiKey,
            Name = "X-API-KEY",
            In = ParameterLocation.Header,
            Description = "Enter your API key.",
        }
    );

    options.AddSecurityRequirement(document => new OpenApiSecurityRequirement
    {
        [new OpenApiSecuritySchemeReference("ApiKey", document)] = [],
    });

    var xmlFile = $"{Assembly.GetExecutingAssembly().GetName().Name}.xml";

    var xmlPath = Path.Combine(AppContext.BaseDirectory, xmlFile);

    options.IncludeXmlComments(xmlPath);
});
builder.Services.AddOutputCache(options =>
{
    options.AddPolicy(
        "ToursCache",
        policy =>
        {
            policy.Expire(TimeSpan.FromSeconds(15));
        }
    );
});
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

    options.AddFixedWindowLimiter(
        "ApiLimit",
        limiterOptions =>
        {
            limiterOptions.PermitLimit = 40;
            limiterOptions.Window = TimeSpan.FromMinutes(1);
            limiterOptions.QueueLimit = 0;
            limiterOptions.AutoReplenishment = true;
        }
    );
});

var app = builder.Build();

app.UseMiddleware<ExceptionHandlingMiddleware>();

app.UseHttpsRedirection();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();

    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/swagger/v1/swagger.json", "Tour Booking API v1");
    });
}

app.UseRouting();

app.UseMiddleware<ApiKeyMiddleware>();

app.UseRateLimiter();

app.UseOutputCache();

app.MapControllers().RequireRateLimiting("ApiLimit");

app.Run();
