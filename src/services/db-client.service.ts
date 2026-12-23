import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom, Observable, switchMap, take } from 'rxjs';
import { Expense } from '../types/expenses';

@Injectable({
  providedIn: 'root'
})
export class DbClientService {

  apiUrl = "http://localhost:8085/api";
  expensesUrl = this.apiUrl + "/Expenses";
  expensesCSVUrl = this.apiUrl + "/ExpensesCSV";

  constructor(private http: HttpClient) { }

  // Expenses

  getExpenses(): Observable<Expense[]> {
    return this.http.get<Expense[]>(this.expensesUrl)
  }

  getExpense(id: number): Observable<Expense> {
    return this.http.get<Expense>(this.expensesUrl + `/${id}`);
  }

  getExpenseByName(name: string): Observable<Expense> {
    return this.http.get<Expense>(this.expensesUrl + `/${name}`);
  }

  createExpense(expense: Expense): Observable<Expense> {
    return this.http.post<Expense>(this.expensesUrl, expense);
  }

  updateExpense(expense: Expense): Observable<Expense> {
    return this.http.put<Expense>(this.expensesUrl + `${expense.id}`, expense);
  }

  updateExpenseByName(expense: Expense): Observable<Expense> {
    return this.getExpenseByName(expense.name).pipe(
      take(1),
      switchMap(originalExpense => {
        expense.id = originalExpense.id;
        return this.updateExpense(expense);
      })
    );
  }

  deleteExpense(id: number): Observable<string> {
    return this.http.delete<string>(this.expensesUrl + `${id}`);
  }

  // ExpensesCSV

}
