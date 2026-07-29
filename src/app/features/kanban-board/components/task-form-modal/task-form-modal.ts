import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogActions, MatDialogContent, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormField, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { noWhiteSpaceValidator } from '@shared/utils/input-validators';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-task-form-modal',
  imports: [
    ReactiveFormsModule,

    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,

    MatDatepickerModule,
    MatNativeDateModule,

    MatButtonModule,
    MatDialogModule,
  ],
  templateUrl: './task-form-modal.html',
  styleUrl: './task-form-modal.scss',
  providers: [MatDatepickerModule]
})
export class TaskFormModal {
  private _fb = inject(NonNullableFormBuilder);

  private _dialogRef = inject(MatDialogRef<TaskFormModal>);

  readonly taskForm = this._fb.group({
    title: ['', [Validators.required, noWhiteSpaceValidator()]],
    description: ['', [Validators.required, noWhiteSpaceValidator()]],
    storyPoints: ['', [Validators.required]],
    priority: ['', [Validators.required]],
    status: ['', [Validators.required]],
    dueDate: ['', [Validators.required]],
    plannedDate: ['', [Validators.required]],
  });

  saveTask() {
    // TODO: Implement the logic to save the task using the form data
  }

  closeModal() {
    this._dialogRef.close();
  }
}
