import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})

export class NavComponent {
  private router = inject(Router);

  navRoutes = this.router.config.filter(
    route => route.path !== '**' && route.path !== ''
  );

  constructor() {
    //console.log('ROUTES:', this.router.config);
    console.log(this.navRoutes)
  }
}

