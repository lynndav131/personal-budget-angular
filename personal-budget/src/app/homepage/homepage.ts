import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Article } from '../article/article';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'pb-homepage',
  imports: [Article],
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
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit(): void {
    this.http.get<any>('http://localhost:3000/budget').subscribe({
      next: res => {
        const budgetData = res?.myBudget;
        if (!budgetData) return;

        for (let i = 0; i < budgetData.length; i++) {
          this.dataSource.datasets[0].data[i] = budgetData[i].budget;
          this.dataSource.labels[i] = budgetData[i].title;
        }

        // ✅ Only run chart logic in the browser
        if (isPlatformBrowser(this.platformId)) {
          this.createChart();
        }
      },
      error: err => console.error('HTTP error:', err)
    });
  }

createChart() {
  const canvas = document.getElementById('myChart') as HTMLCanvasElement | null;
  if (canvas) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      new Chart(ctx, {
        type: 'doughnut',
        data: this.dataSource
      });
    }
  }
}
}
