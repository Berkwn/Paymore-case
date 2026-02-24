export interface TaxDetail {
  type: string;
  rate: number;
  amount: number;
}

export interface Commission {
  rate: number;
  calculatedAmount: number;
}

export interface Financials {
  baseAmount: number;
  currency: string;
  commission: Commission;
  taxDetails: TaxDetail[];
}

export interface Branch {
  branchCode: string;
  city: string;
}

export interface Merchant {
  id: string;
  category: string;
  branch: Branch | null; 
}

export interface Location {
  countryCode: string;
  region: string;
}

export interface Context {
  deviceOS: string;
  ipAddress: string;
  location: Location;
}

export interface Metadata {
  terminalId: string;
  is3DSecure: boolean;
  campaignCode: string | null;
  refundInfo: string | null;
}

export interface Transaction {
  id: string;
  timestamp: string;
  paymentType: number;
  status: 'SUCCESS' | 'FAILED' | 'PENDING' | 'REFUNDED';
  financials: Financials;
  merchant: Merchant;
  context: Context | null; 
  metadata: Metadata;
}