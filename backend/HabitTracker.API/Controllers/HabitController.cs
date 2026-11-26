using HabitTracker.API.DTOs.Habit;
using HabitTracker.API.Services;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HabitTracker.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class HabitController : ControllerBase
    {
        private readonly HabitService _habitService;

        public HabitController(HabitService habitService)
        {
            _habitService = habitService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var habits = await _habitService.GetAllAsync();

            return Ok(habits);
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var habit = await _habitService.GetByIdAsync(id);

            if (habit == null)
            {
                return NotFound(new
                {
                    message = "Habit not found."
                });
            }

            return Ok(habit);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateHabitDto request)
        {
            var habit = await _habitService.CreateAsync(request);

            return CreatedAtAction(
                nameof(GetById),
                new { id = habit.Id },
                habit
            );
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(
            int id,
            UpdateHabitDto request)
        {
            var habit = await _habitService.UpdateAsync(id, request);

            if (habit == null)
            {
                return NotFound(new
                {
                    message = "Habit not found."
                });
            }

            return Ok(habit);
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _habitService.DeleteAsync(id);

            if (!deleted)
            {
                return NotFound(new
                {
                    message = "Habit not found."
                });
            }

            return Ok(new
            {
                message = "Habit deleted successfully."
            });
        }
    }
}