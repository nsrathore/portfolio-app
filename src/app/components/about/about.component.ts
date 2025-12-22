import { Component } from '@angular/core';


@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section>
      <h2>About Me</h2>
      <p>
        Hi! I'm <strong>Nikhilendra Rathore</strong>, a web developer passionate about
        Angular, TypeScript, and modern web technologies.
      </p>
    </section>
  `
})
export class AboutComponent {}
