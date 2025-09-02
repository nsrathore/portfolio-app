import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section>
      <h2>Skills</h2>
      <ul>
        <li *ngFor="let skill of skills">{{ skill }}</li>
      </ul>
    </section>
  `
})
export class SkillsComponent {
  skills = ['Angular', 'TypeScript', 'JavaScript', 'Node.js', 'Git', 'Firebase'];
}
