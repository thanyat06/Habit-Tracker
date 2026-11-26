
import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { Habit, CreateHabit, UpdateHabit } from '../../../models/habit';
import { HabitService } from '../../../core/services/habit';

@Component({
  selector: 'app-habit-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './habit-management.html',
  styleUrl: './habit-management.css'
})
export class HabitManagement implements OnInit {

  private habitService = inject(HabitService);
  private fb = inject(FormBuilder);

  // Signals
  habits = signal<Habit[]>([]);
  isLoading = signal<boolean>(true);
  isSaving = signal<boolean>(false);
  showForm = signal<boolean>(false);

  editingHabit = signal<Habit | null>(null);

  successMessage = signal<string>('');
  errorMessage = signal<string>('');

  // Computed values
  totalHabits = computed(() => this.habits().length);

  activeCategories = computed(() =>
    new Set(this.habits().map(habit => habit.category)).size
  );

  habitForm = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', Validators.maxLength(500)],
    category: ['Personal', Validators.required],
    dailyGoal: [1, [Validators.required, Validators.min(1)]],
    unit: ['Times', Validators.required]
  });

  categories = [
    'Personal',
    'Health',
    'Fitness',
    'Learning',
    'Productivity',
    'Mindfulness',
    'Other'
  ];

  ngOnInit(): void {
    this.loadHabits();
  }

  // Load all active habits
  loadHabits(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.habitService.getAll().subscribe({
      next: (response) => {
        this.habits.set(response);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading habits:', error);

        this.errorMessage.set(
          'Unable to load habits. Please try again.'
        );

        this.isLoading.set(false);
      }
    });
  }

  // Open create form
  openCreateForm(): void {
    this.editingHabit.set(null);

    this.habitForm.reset({
      name: '',
      description: '',
      category: 'Personal',
      dailyGoal: 1,
      unit: 'Times'
    });

    this.successMessage.set('');
    this.errorMessage.set('');
    this.showForm.set(true);
  }

  // Open edit form
  openEditForm(habit: Habit): void {
    this.editingHabit.set(habit);

    this.habitForm.patchValue({
      name: habit.name,
      description: habit.description,
      category: habit.category,
      dailyGoal: habit.dailyGoal,
      unit: habit.unit
    });

    this.successMessage.set('');
    this.errorMessage.set('');
    this.showForm.set(true);
  }

  // Close form
  closeForm(): void {
    if (this.isSaving()) {
      return;
    }

    this.showForm.set(false);
    this.editingHabit.set(null);
    this.habitForm.reset();
  }

  // Create or update habit
  saveHabit(): void {

    if (this.habitForm.invalid || this.isSaving()) {
      this.habitForm.markAllAsTouched();
      return;
    }

    this.isSaving.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const formValue = this.habitForm.getRawValue();

    if (this.editingHabit()) {

      const habitId = this.editingHabit()!.id;

      const updateData: UpdateHabit = {
        name: formValue.name!.trim(),
        description: formValue.description?.trim() || '',
        category: formValue.category!,
        dailyGoal: Number(formValue.dailyGoal),
        unit: formValue.unit!.trim()
      };

      this.habitService.update(habitId, updateData).subscribe({
        next: () => {
          this.isSaving.set(false);
          this.showForm.set(false);
          this.editingHabit.set(null);

          this.successMessage.set('Habit updated successfully!');

          this.loadHabits();
        },
        error: (error) => {
          console.error('Error updating habit:', error);
          this.errorMessage.set('Unable to update habit.');
          this.isSaving.set(false);
        }
      });

    } else {

      const createData: CreateHabit = {
        name: formValue.name!.trim(),
        description: formValue.description?.trim() || '',
        category: formValue.category!,
        dailyGoal: Number(formValue.dailyGoal),
        unit: formValue.unit!.trim()
      };

      this.habitService.create(createData).subscribe({
        next: () => {
          this.isSaving.set(false);
          this.showForm.set(false);
          this.editingHabit.set(null);

          this.successMessage.set('Habit created successfully!');

          // Refresh the list after successful creation
          this.loadHabits();
        },
        error: (error) => {
          console.error('Error creating habit:', error);
          this.errorMessage.set('Unable to create habit.');
          this.isSaving.set(false);
        }
      });
    }
  }

  // Delete habit
  deleteHabit(habit: Habit): void {

    const confirmed = window.confirm(
      `Are you sure you want to delete "${habit.name}"?`
    );

    if (!confirmed) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    this.habitService.delete(habit.id).subscribe({
      next: () => {
        this.successMessage.set('Habit deleted successfully!');

        // Update the list immediately
        this.habits.update(current =>
          current.filter(item => item.id !== habit.id)
        );
      },
      error: (error) => {
        console.error('Error deleting habit:', error);
        this.errorMessage.set('Unable to delete habit.');
      }
    });
  }

  // Category icons
  getCategoryIcon(category: string): string {
    const icons: Record<string, string> = {
      Personal: 'bi-person',
      Health: 'bi-heart-pulse',
      Fitness: 'bi-activity',
      Learning: 'bi-book',
      Productivity: 'bi-lightning',
      Mindfulness: 'bi-flower1',
      Other: 'bi-stars'
    };

    return icons[category] || 'bi-stars';
  }
}
