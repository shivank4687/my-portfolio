import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import {
  PROJECTS,
  ProjectCaseStudy,
} from '../../data/portfolio.content';

@Component({
  selector: 'app-project-info',
  imports: [CommonModule],
  templateUrl: './project-info.component.html',
  styleUrl: './project-info.component.css',
})
export class ProjectInfoComponent {
  @Input() projects: ProjectCaseStudy[] = PROJECTS;
}
