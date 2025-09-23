import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { DataService, BudgetItem } from '../data';
import { isPlatformBrowser } from '@angular/common';
import { Article } from '../article/article';
import { Chart } from 'chart.js/auto';
import { Breadcrumbs } from '../breadcrumbs/breadcrumbs';

@Component({
  selector: 'pb-homepage',
  imports: [Article, Breadcrumbs],
  templateUrl: './homepage.html',
  styleUrl: './homepage.scss'
})
export class Homepage implements OnInit {

  public dataSource = {
    labels: [] as string[],
    datasets: [
      {
        data: [] as number[],
        backgroundColor: [
          '#ffcd56',
          '#ff6384',
          '#36a2eb',
          '#fd6b19'
        ]
      }
    ]
  };

  constructor(
    private dataService: DataService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit(): void {
    // ✅ Only run chart logic in the browser
    if (isPlatformBrowser(this.platformId)) {
      this.dataService.getBudgetData().subscribe(budgetData => {
        for (let item of budgetData) {
          this.dataSource.labels.push(item.title);
          this.dataSource.datasets[0].data.push(item.budget);
        }
        this.createChart();
      });
    }
  }

  createChart(): void {
    const canvas = document.getElementById('myChart') as HTMLCanvasElement | null;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        new Chart(ctx, {
          type: 'doughnut',
          data: this.dataSource,
          options: {
            responsive: true,
            plugins: {
              legend: { position: 'bottom' },
              title: { display: true, text: 'Budget Breakdown' }
            }
          }
        });
      }
    }
  }
}
