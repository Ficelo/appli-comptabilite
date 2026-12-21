import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Expense } from '../types/expenses';

@Injectable({
  providedIn: 'root'
})
export class DbClientServiceService {

  apiUrl = "http://localhost:8085/api";
  expensesUrl = this.apiUrl + "/Expenses";
  expensesCSVUrl = this.apiUrl + "/ExpensesCSV";

  constructor(private http: HttpClient) { }

  getExpenses(): Observable<Expense[]> {
    return this.http.get<Expense[]>(this.expensesUrl)
  }

  getExpense(id: number): Observable<Expense> {
    return this.http.get<Expense>(this.expensesUrl + `/${id}`);
  }

  createExpense(expense: Expense): Observable<Expense> {
    return this.http.post<Expense>(this.expensesUrl, expense);
  }

  updateExpense(expense: Expense): Observable<Expense> {
    return this.http.put<Expense>(this.expensesUrl + `${expense.id}`, expense);
  }

  deleteExpense(id: number): Observable<string> {
    return this.http.delete<string>(this.expensesUrl + `${id}`);
  }

}
