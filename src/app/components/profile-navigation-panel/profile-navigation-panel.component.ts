import { Component, OnDestroy, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { IconComponent } from '../icon/icon.component';
import { SITE } from '../../data/portfolio.content';

@Component({
  selector: 'app-profile-navigation-panel',
  imports: [RouterLink, RouterLinkActive, IconComponent],
  templateUrl: './profile-navigation-panel.component.html',
  styleUrl: './profile-navigation-panel.component.css',
})
export class ProfileNavigationPanelComponent implements OnDestroy {
  site = SITE;
  private readonly router = inject(Router);
  private readonly sub: Subscription;

  constructor() {
    this.sub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => this.collapseMobileNav());
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  private collapseMobileNav(): void {
    const nav = document.getElementById('navigation');
    if (!nav?.classList.contains('show')) {
      return;
    }
    nav.classList.remove('show');
    document
      .querySelectorAll('[data-bs-target="#navigation"]')
      .forEach((btn) => {
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.add('collapsed');
      });
  }
}
