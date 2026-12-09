import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectInfoComponent } from '../project-info/project-info.component';
import { IconComponent } from '../icon/icon.component';
import { PROJECTS, SITE } from '../../data/portfolio.content';

@Component({
  selector: 'app-portfolio',
  imports: [ProjectInfoComponent, RouterLink, IconComponent],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css',
})
export class PortfolioComponent {
  site = SITE;
  projects = PROJECTS;
}
