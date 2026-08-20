export interface Policy {
  id: number;
  policyNumber: string;
  type: string;
  status: string;
  premiumAmount: number;
  inceptionDate: string;
  expiryDate: string;
  createdAt: string;
  customer: Customer;
  quoteOptions: QuoteOption[];
}

export interface Customer {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: string;
  age: number;
}

export interface QuoteOption {
  id: number;
  coverLevel: string;
  basePremium: number;
  taxAmount: number;
  totalPremium: number;
  isSelected: boolean;
}

export interface QuoteRequest {
  policyType: string;
  customerId: number;
  inceptionDate: string;
  expiryDate: string;
}

export interface QuoteResponse {
  policyNumber: string;
  status: string;
  options: QuoteOption[];
}
