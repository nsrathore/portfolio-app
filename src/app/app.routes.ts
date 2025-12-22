import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { AboutComponent } from './components/about/about.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ContactComponent } from './components/contact/contact.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent, data: {label: 'Home'}},
  { path: 'about', component: AboutComponent, data: { label: 'About' }},
  { path: 'projects', component: ProjectsComponent, data: { label: 'Projects' } },
  { path: 'skills', component: SkillsComponent, data: { label: 'Skills' } },
  { path: 'contact', component: ContactComponent, data: { label: 'Contact' } },
  { path: '', redirectTo: '/about', pathMatch: 'full' }
];
