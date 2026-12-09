import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { downloadAsPDF } from '../../utils/file.utils';
import { IconComponent } from '../icon/icon.component';
import { RESUME, SITE } from '../../data/portfolio.content';

@Component({
  selector: 'app-resume',
  imports: [CommonModule, IconComponent],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.css',
})
export class ResumeComponent {
  site = SITE;
  resume = RESUME;

  downloadResume(): void {
    downloadAsPDF('my-resume', 'shiwank_fullstack_developer_resume');
  }
}
