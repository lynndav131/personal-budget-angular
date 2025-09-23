import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';

export interface BudgetItem {
  title: string;
  budget: number;
}

@Injectable({ providedIn: 'root' })
export class DataService {
  private budgetData: BudgetItem[] | null = null;

  constructor(private http: HttpClient) {}

  getBudgetData(): Observable<BudgetItem[]> {
    if (this.budgetData) {
      return of(this.budgetData);
    }

    // Fetch from backend and cache
    return this.http.get<{ myBudget: BudgetItem[] }>('http://localhost:3000/budget').pipe(
      tap(response => {
        this.budgetData = response.myBudget;
      }),
      // Return just the array
      tap(response => console.log('Fetched from backend:', response.myBudget)),
      // Optional: map to just the array
      map(response => response.myBudget)
    );
  }
}
