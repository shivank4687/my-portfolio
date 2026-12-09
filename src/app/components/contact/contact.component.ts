import { Component } from '@angular/core';
import { SITE } from '../../data/portfolio.content';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  site = SITE;
}
