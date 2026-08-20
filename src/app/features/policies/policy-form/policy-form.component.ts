import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PolicyService } from '../../../core/services/policy.service';
import { QuoteResponse } from '../../../shared/models/policy.model';

@Component({
  selector: 'app-policy-form',
  templateUrl: './policy-form.component.html',
  styleUrls: ['./policy-form.component.scss']
})
export class PolicyFormComponent implements OnInit {
  quoteForm!: FormGroup;
  quoteResult: QuoteResponse | null = null;
  isSubmitting = false;
  isSelectingCover = false;
  errorMessage = '';
  successMessage = '';

  readonly policyTypes = ['Medical', 'Travel'];
  readonly today = new Date().toISOString().split('T')[0];

  constructor(
    private fb: FormBuilder,
    private policyService: PolicyService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.quoteForm = this.fb.group({
      policyType:    ['Medical', Validators.required],
      customerId:    ['', [Validators.required, Validators.min(1)]],
      inceptionDate: ['', [Validators.required, this.futureDateValidator]],
      expiryDate:    ['', Validators.required]
    }, { validators: this.dateRangeValidator });
  }

  get policyType()    { return this.quoteForm.get('policyType'); }
  get customerId()    { return this.quoteForm.get('customerId'); }
  get inceptionDate() { return this.quoteForm.get('inceptionDate'); }
  get expiryDate()    { return this.quoteForm.get('expiryDate'); }

  futureDateValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    return new Date(control.value) >= new Date(new Date().toISOString().split('T')[0])
      ? null
      : { pastDate: true };
  }

  dateRangeValidator(group: AbstractControl): ValidationErrors | null {
    const inception = group.get('inceptionDate')?.value;
    const expiry    = group.get('expiryDate')?.value;
    if (!inception || !expiry) return null;
    return new Date(expiry) > new Date(inception) ? null : { invalidRange: true };
  }

  onGenerateQuote(): void {
    if (this.quoteForm.invalid) {
      this.quoteForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.quoteResult  = null;

    this.policyService.generateQuote(this.quoteForm.value).subscribe({
      next: (result) => {
        this.quoteResult  = result;
        this.isSubmitting = false;
      },
      error: (err) => {
        this.errorMessage = err.error?.message ?? 'Failed to generate quote.';
        this.isSubmitting = false;
      }
    });
  }

  onSelectCover(coverLevel: string): void {
    if (!this.quoteResult) return;

    this.isSelectingCover = true;
    this.policyService.selectCover(this.quoteResult.policyNumber, coverLevel).subscribe({
      next: () => {
        this.successMessage   = `Cover level '${coverLevel}' selected. Policy ${this.quoteResult!.policyNumber} is now Accepted.`;
        this.isSelectingCover = false;
        setTimeout(() => this.router.navigate(['/policies']), 2000);
      },
      error: () => {
        this.errorMessage     = 'Failed to select cover. Please try again.';
        this.isSelectingCover = false;
      }
    });
  }
}
