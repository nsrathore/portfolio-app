import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section>
      <h2>About Me</h2>
      <p>
        Hi! I'm <strong>Your Name</strong>, a web developer passionate about
        Angular, TypeScript, and modern web technologies.
      </p>
    </section>
  `
})
export class AboutComponent {}
