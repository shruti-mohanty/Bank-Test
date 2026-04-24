import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { txns } from '../Bank';

@Component({
  selector: 'app-record-table',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './record-table.component.html',
  styleUrl: './record-table.component.css'
})
export class RecordTableComponent {
selectedDate?: string;
  msg: string = '';

  transactions: any[] = [];
  filteredTransactions: any[] = [];

  ngOnInit(): void {
    this.transactions = txns;
    this.filteredTransactions = [...this.transactions];
  }

  filterByDate() {
    this.msg = ''; // reset message

    if (!this.selectedDate) {
      this.msg = "Please select a date";
      this.filteredTransactions = [];
      return;
    }


    const d = new Date(this.selectedDate);
    const formattedDate =
      d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');

    this.filteredTransactions = this.transactions.filter(
      (txn: any) => txn.date === formattedDate
    );


    if (this.filteredTransactions.length === 0) {
      this.msg = "No transactions found";
    }
  }

  sortByAmount() {
    this.filteredTransactions = [...this.filteredTransactions].sort(
      (a, b) => a.amount - b.amount
    );
  }

}
