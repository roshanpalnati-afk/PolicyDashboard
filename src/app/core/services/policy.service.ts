import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Policy, QuoteRequest, QuoteResponse } from '../../shared/models/policy.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PolicyService {
  private readonly baseUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  getAllPolicies(): Observable<Policy[]> {
    return this.http.get<Policy[]>(`${this.baseUrl}/policy`);
  }

  getPolicyById(id: number): Observable<Policy> {
    return this.http.get<Policy>(`${this.baseUrl}/policy/${id}`);
  }

  getPoliciesByCustomer(customerId: number): Observable<Policy[]> {
    return this.http.get<Policy[]>(`${this.baseUrl}/policy/customer/${customerId}`);
  }

  generateQuote(request: QuoteRequest): Observable<QuoteResponse> {
    return this.http.post<QuoteResponse>(`${this.baseUrl}/quote`, request);
  }

  getQuote(policyNumber: string): Observable<QuoteResponse> {
    return this.http.get<QuoteResponse>(`${this.baseUrl}/quote/${policyNumber}`);
  }

  selectCover(policyNumber: string, coverLevel: string): Observable<void> {
    const params = new HttpParams().set('coverLevel', coverLevel);
    return this.http.patch<void>(`${this.baseUrl}/quote/${policyNumber}/select`, null, { params });
  }
}
