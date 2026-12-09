import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../data/portfolio.content';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="main-wrapper">
      <section class="cta-section theme-bg-light py-5">
        <div class="container text-center single-col-max-width">
          <h1 class="heading">Page not found</h1>
          <p class="intro mb-4">
            That URL is not part of {{ site.name }}'s portfolio. Head back to
            About or open the project list.
          </p>
          <a class="btn btn-primary me-2" routerLink="/">About Me</a>
          <a class="btn btn-secondary" routerLink="/portfolio">Portfolio</a>
        </div>
      </section>
    </div>
  `,
})
export class NotFoundComponent {
  site = SITE;
}
