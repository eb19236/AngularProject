var builder = WebApplication.CreateBuilder(args);

// הגדרת פוליסת CORS פתוחה לחלוטין שמקבלת כל דפדפן
builder.Services.AddCors(options => {
    options.AddPolicy("AllowAll", policy => {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// הפעלת ה-CORS (חובה לפני ה-Routing וה-Endpoints)
app.UseCors("AllowAll");

// רשימת המשימות הדינמית שלנו
var tasks = new List<object>
{
    new { title = "לסיים תרגיל 4", description = "להוסיף ngFor ו-ngClass", dueDate = "2026-05-20", isComplete = false },
    new { title = "קניות לשבת", description = "חלות ויין מובחר", dueDate = "2026-05-23", isComplete = true }
};

// נקודות הקצה (Endpoints)
app.MapGet("/api/tasks", () => Results.Json(tasks));

app.MapPost("/api/tasks", (System.Text.Json.JsonElement newTask) => {
    tasks.Add(newTask);
    return Results.Ok();
});

app.Run();