import { Component, OnInit } from '@angular/core';
import { Policy } from '../../../shared/models/policy.model';
import { PolicyService } from '../../../core/services/policy.service';

@Component({
  selector: 'app-policy-list',
  templateUrl: './policy-list.component.html',
  styleUrls: ['./policy-list.component.scss']
})
export class PolicyListComponent implements OnInit {
  policies: Policy[] = [];
  filteredPolicies: Policy[] = [];
  isLoading = true;
  errorMessage = '';
  searchTerm = '';
  selectedStatus = '';

  readonly statuses = ['Draft', 'Quoted', 'Accepted'];

  constructor(private policyService: PolicyService) {}

  ngOnInit(): void {
    this.loadPolicies();
  }

  loadPolicies(): void {
    this.isLoading = true;
    this.policyService.getAllPolicies().subscribe({
      next: (policies) => {
        this.policies         = policies;
        this.filteredPolicies = policies;
        this.isLoading        = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load policies.';
        this.isLoading    = false;
      }
    });
  }

  applyFilter(): void {
    this.filteredPolicies = this.policies.filter(p => {
      const matchesSearch = !this.searchTerm ||
        p.policyNumber.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        p.customer.email.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesStatus = !this.selectedStatus || p.status === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      'Draft':    'badge-grey',
      'Quoted':   'badge-blue',
      'Accepted': 'badge-green'
    };
    return map[status] ?? 'badge-grey';
  }
}
