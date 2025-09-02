import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section>
      <h2>Contact Me</h2>
      <form (ngSubmit)="onSubmit()" #contactForm="ngForm">
        <label>
          Name:
          <input type="text" name="name" ngModel required />
        </label>
        <label>
          Email:
          <input type="email" name="email" ngModel required />
        </label>
        <label>
          Message:
          <textarea name="message" ngModel required></textarea>
        </label>
        <button type="submit" [disabled]="!contactForm.valid">Send</button>
      </form>
    </section>
  `
})
export class ContactComponent {
  onSubmit() {
    alert('Thank you! Your message has been sent.');
  }
}
