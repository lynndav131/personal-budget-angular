import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'pb-article',
  imports: [],
  templateUrl: './article.html',
  styleUrl: './article.scss'
})
export class Article implements OnInit {

  @Input() title = 'Title';
  @Input() content = 'Content';

  constructor() { }

  ngOnInit(): void {

  }
}
