using HabitTracker.API.Models;

namespace HabitTracker.API.Repositories.Interfaces
{
    public interface IHabitRepository
    {
        Task<List<Habit>> GetAllAsync();

        Task<Habit?> GetByIdAsync(int id);

        Task AddAsync(Habit habit);

        Task SaveChangesAsync();
    }
}