import { Component, Input } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Transaction } from '../../../core/models/transaction.model';
import { PaymentTypePipe } from '../../pipes/payment-type.pipe';

@Component({
  selector: 'app-transaction-card',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe,PaymentTypePipe], 
  templateUrl: './transaction-card.component.html',
  styleUrl: './transaction-card.component.scss'
})
export class TransactionCardComponent {
  
  @Input({ required: true }) transaction!: Transaction;
}