import { CommonModule } from '@angular/common';
import { Component,inject,HostListener,OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Observable,BehaviorSubject,map,shareReplay, combineLatest } from 'rxjs';
import { TransactionService } from '../../core/services/transaction.service';
import { AuthService } from '../../core/services/auth.service';
import { Transaction } from '../../core/models/transaction.model';
import { TransactionCardComponent } from '../../shared/components/transaction-card/transaction-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, TransactionCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
    private router = inject(Router);
    private transactionService = inject(TransactionService);
    private authService = inject(AuthService);



    private displaylimit$ = new BehaviorSubject<number>(12);

    private allTransactions$ = this.transactionService.getTransactions().pipe(
        shareReplay(1) 
        //jsonu bir kere okuyor tüm veriyi bellekte tutuyor, 
        // sonraki aboneliklerde tekrar http isteği yapmıyor
    );
    transactions$: Observable<Transaction[]> = combineLatest([this.allTransactions$, this.displaylimit$]).pipe(
        map(([transactions, limit]) => transactions.slice(0, limit))
    );
    

    @HostListener('window:scroll', ['$event'])
    onscroll(event: Event) {
        const pos = (document.documentElement.scrollTop || document.body.scrollTop) + document.documentElement.offsetHeight;
        const max = document.documentElement.scrollHeight;
        if (pos >= max) {
            this.loadMore();
        }
    }

    loadMore() {
        const currentLimit = this.displaylimit$.getValue();
        this.displaylimit$.next(currentLimit + 1);
    }


    logout() {
        this.authService.logout();
        this.router.navigate(['/login']);
    }

}