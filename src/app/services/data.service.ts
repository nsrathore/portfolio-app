import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class DataService {
  getProjects(): Project[] {
    return [
      {
        title: 'Portfolio Website',
        description: 'Personal portfolio built with Angular 17+.',
        image: 'assets/portfolio.png',
        link: 'https://myportfolio.com'
      }
    ];
  }
}
