import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectInfoComponent } from '../project-info/project-info.component';
import { IconComponent } from '../icon/icon.component';
import {
  SITE,
  SKILLS,
  featuredProjects,
} from '../../data/portfolio.content';

@Component({
  selector: 'app-profile',
  imports: [RouterLink, CommonModule, ProjectInfoComponent, IconComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {
  site = SITE;
  skills = SKILLS;
  featured = featuredProjects(4);
}
