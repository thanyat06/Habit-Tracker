using System.ComponentModel.DataAnnotations;

namespace HabitTracker.API.DTOs.Habit
{
    public class CreateHabitDto
    {
        [Required]
        [StringLength(100, MinimumLength = 2)]
        public string Name { get; set; } = string.Empty;

        [StringLength(500)]
        public string? Description { get; set; }

        [Required]
        [StringLength(50, MinimumLength = 2)]
        public string Category { get; set; } = string.Empty;

        [Range(1, 10000)]
        public int DailyGoal { get; set; }

        [Required]
        [StringLength(30, MinimumLength = 1)]
        public string Unit { get; set; } = string.Empty;
    }
}