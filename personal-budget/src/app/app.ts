import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { Menu } from './menu/menu';
import { Hero } from './hero/hero';
import { Footer } from './footer/footer';
import { Article } from './article/article';
import { Homepage } from './homepage/homepage';
import { Contact } from './contact/contact';

@Component({
  selector: 'pb-root',
  imports: [
    RouterOutlet,
    RouterModule,
    Menu,
    Hero,
    Footer,
    Homepage,
    Article,
    Contact
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('personal-budget');
}
