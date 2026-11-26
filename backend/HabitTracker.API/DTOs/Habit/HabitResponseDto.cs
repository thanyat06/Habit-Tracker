namespace HabitTracker.API.DTOs.Habit
{
    public class HabitResponseDto
    {
        public int Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public string? Description { get; set; }

        public string Category { get; set; } = string.Empty;

        public int DailyGoal { get; set; }

        public string Unit { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; }
    }
}