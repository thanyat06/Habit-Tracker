using HabitTracker.API.DTOs.Habit;
using HabitTracker.API.Models;
using HabitTracker.API.Repositories.Interfaces;

namespace HabitTracker.API.Services
{
    public class HabitService
    {
        private readonly IHabitRepository _repository;

        public HabitService(IHabitRepository repository)
        {
            _repository = repository;
        }

        public async Task<List<HabitResponseDto>> GetAllAsync()
        {
            var habits = await _repository.GetAllAsync();

            return habits.Select(MapToDto).ToList();
        }

        public async Task<HabitResponseDto?> GetByIdAsync(int id)
        {
            var habit = await _repository.GetByIdAsync(id);

            return habit == null ? null : MapToDto(habit);
        }

        public async Task<HabitResponseDto> CreateAsync(CreateHabitDto request)
        {
            var habit = new Habit
            {
                Name = request.Name.Trim(),
                Description = request.Description?.Trim(),
                Category = request.Category.Trim(),
                DailyGoal = request.DailyGoal,
                Unit = request.Unit.Trim(),
                CreatedAt = DateTime.UtcNow,
                IsActive = true
            };

            await _repository.AddAsync(habit);
            await _repository.SaveChangesAsync();

            return MapToDto(habit);
        }

        public async Task<HabitResponseDto?> UpdateAsync(
            int id,
            UpdateHabitDto request)
        {
            var habit = await _repository.GetByIdAsync(id);

            if (habit == null)
            {
                return null;
            }

            habit.Name = request.Name.Trim();
            habit.Description = request.Description?.Trim();
            habit.Category = request.Category.Trim();
            habit.DailyGoal = request.DailyGoal;
            habit.Unit = request.Unit.Trim();

            await _repository.SaveChangesAsync();

            return MapToDto(habit);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var habit = await _repository.GetByIdAsync(id);

            if (habit == null)
            {
                return false;
            }

            habit.IsActive = false;

            await _repository.SaveChangesAsync();

            return true;
        }

        private static HabitResponseDto MapToDto(Habit habit)
        {
            return new HabitResponseDto
            {
                Id = habit.Id,
                Name = habit.Name,
                Description = habit.Description,
                Category = habit.Category,
                DailyGoal = habit.DailyGoal,
                Unit = habit.Unit,
                CreatedAt = habit.CreatedAt
            };
        }
    }
}