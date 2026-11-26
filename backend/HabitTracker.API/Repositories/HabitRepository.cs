using HabitTracker.API.Data;
using HabitTracker.API.Models;
using HabitTracker.API.Repositories.Interfaces;

using Microsoft.EntityFrameworkCore;

namespace HabitTracker.API.Repositories
{
    public class HabitRepository : IHabitRepository
    {
        private readonly AppDbContext _context;

        public HabitRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Habit>> GetAllAsync()
        {
            return await _context.Habits
                .Where(h => h.IsActive)
                .OrderByDescending(h => h.CreatedAt)
                .ToListAsync();
        }

        public async Task<Habit?> GetByIdAsync(int id)
        {
            return await _context.Habits
                .FirstOrDefaultAsync(h => h.Id == id && h.IsActive);
        }

        public async Task AddAsync(Habit habit)
        {
            await _context.Habits.AddAsync(habit);
        }

        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}