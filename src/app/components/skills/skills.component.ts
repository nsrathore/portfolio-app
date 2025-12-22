import { Component } from '@angular/core';


@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  template: `
    <section>
      <h2>Skills</h2>
      <ul>
        @for (skill of skills; track skill) {
          <li>{{ skill }}</li>
        }
      </ul>
    </section>
    `
})
export class SkillsComponent {
  skills = ['Angular', 'TypeScript', 'JavaScript', 'Node.js', 'Git', 'Firebase'];
}
