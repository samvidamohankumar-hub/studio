import type { Transaction, Category, Budget } from './types';
import { Utensils, Car, Ticket, ShoppingCart, HeartPulse, Home, Building, PiggyBank, Briefcase, Gift, Settings, IndianRupee } from 'lucide-react';

export const categories: Category[] = [
  { id: '1', name: 'Food', icon: Utensils },
  { id: '2', name: 'Transport', icon: Car },
  { id: '3', name: 'Entertainment', icon: Ticket },
  { id: '4', name: 'Shopping', icon: ShoppingCart },
  { id: '5', name: 'Health', icon: HeartPulse },
  { id: '6', name: 'Utilities', icon: Home },
  { id: '7', name: 'Rent', icon: Building },
  { id: '8', name: 'Savings', icon: PiggyBank },
  { id: '9', name: 'Salary', icon: Briefcase },
  { id: '10', name: 'Gifts', icon: Gift },
  { id: '11', name: 'Other', icon: Settings },
];

const today = new Date();
const formatDate = (date: Date) => date.toISOString().split('T')[0];

export const transactions: Transaction[] = [
  { id: '1', date: formatDate(new Date(today.setDate(today.getDate() - 1))), description: 'Monthly Salary', amount: 415000, type: 'income', category: 'Salary' },
  { id: '2', date: formatDate(new Date(today.setDate(today.getDate() - 2))), description: 'Grocery Store', amount: 6266.5, type: 'expense', category: 'Food' },
  { id: '3', date: formatDate(new Date(today.setDate(today.getDate() - 2))), description: 'Gas Station', amount: 3320, type: 'expense', category: 'Transport' },
  { id: '4', date: formatDate(new Date(today.setDate(today.getDate() - 3))), description: 'Movie Tickets', amount: 2490, type: 'expense', category: 'Entertainment' },
  { id: '5', date: formatDate(new Date(today.setDate(today.getDate() - 4))), description: 'New T-shirt', amount: 2075, type: 'expense', category: 'Shopping' },
  { id: '6', date: formatDate(new Date(today.setDate(today.getDate() - 5))), description: 'Monthly Rent', amount: 124500, type: 'expense', category: 'Rent' },
  { id: '7', date: formatDate(new Date(today.setDate(today.getDate() - 5))), description: 'Electricity Bill', amount: 5395, type: 'expense', category: 'Utilities' },
  { id: '8', date: formatDate(new Date(today.setDate(today.getDate() - 6))), description: 'Pharmacy', amount: 1660, type: 'expense', category: 'Health' },
  { id: '9', date: formatDate(new Date(today.setDate(today.getDate() - 7))), description: 'Lunch with friends', amount: 4565, type: 'expense', category: 'Food' },
  { id: '10', date: formatDate(new Date(today.setDate(today.getDate() - 8))), description: 'Train ticket', amount: 1245, type: 'expense', category: 'Transport' },
  { id: '11', date: formatDate(new Date(today.setDate(today.getDate() - 10))), description: 'Contribution to Savings', amount: 41500, type: 'expense', category: 'Savings' },
  { id: '12', date: formatDate(new Date(today.setDate(today.getDate() - 12))), description: 'Birthday Gift for Mom', amount: 4150, type: 'expense', category: 'Gifts' },
];

export const budgets: Budget[] = categories
  .filter(c => c.name !== 'Salary') // Don't budget for income categories
  .map((category, index) => {
    const spent = transactions
      .filter(t => t.category === category.name && t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);

    let amount = 0;
    switch(category.name) {
      case 'Food': amount = 33200; break;
      case 'Transport': amount = 12450; break;
      case 'Entertainment': amount = 8300; break;
      case 'Shopping': amount = 16600; break;
      case 'Health': amount = 8300; break;
      case 'Utilities': amount = 12450; break;
      case 'Rent': amount = 124500; break;
      case 'Savings': amount = 41500; break;
      case 'Gifts': amount = 4150; break;
      default: amount = 6225; break;
    }

    return {
      id: `${index + 1}`,
      category: category.name,
      amount,
      spent,
    };
});
