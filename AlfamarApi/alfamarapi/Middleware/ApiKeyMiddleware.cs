namespace EventBookingApi.Middleware;

public class ApiKeyMiddleware
{
    private readonly RequestDelegate _next;
    private readonly string _apiKey;

    public ApiKeyMiddleware(RequestDelegate next, IConfiguration configuration)
    {
        _next = next;

        var apiKey = configuration["ApiKeySettings:ApiKey"];

        if (string.IsNullOrWhiteSpace(apiKey))
        {
            throw new InvalidOperationException("API key is not confugured.");
        }

        _apiKey = apiKey;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        if (
            !context.Request.Headers.TryGetValue("X-API-KEY", out var providedKey)
            || providedKey.Count != 1
            || !string.Equals(providedKey[0], _apiKey, StringComparison.Ordinal)
        )
        {
            context.Response.StatusCode = StatusCodes.Status401Unauthorized;

            await context.Response.WriteAsJsonAsync(
                new { message = "A valid API key is required." }
            );

            return;
        }

        await _next(context);
    }
}
