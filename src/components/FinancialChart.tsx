import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { IncomeSource, Expense } from '../types';
import { formatCurrency } from '../utils/formatters';

interface Currency {
  code: string;
  symbol: string;
  name: string;
}

interface FinancialChartProps {
  incomeData: IncomeSource[];
  expenseData: Expense[];
  currency: Currency;
}

export const FinancialChart: React.FC<FinancialChartProps> = ({ incomeData, expenseData, currency }) => {
  const totalIncome = incomeData.reduce((sum, item) => sum + item.amount, 0);
  const totalExpenses = expenseData.reduce((sum, item) => sum + item.amount, 0);
  const netCashFlow = totalIncome - totalExpenses;

  const data = [
    { name: 'Income', amount: totalIncome },
    { name: 'Expenses', amount: totalExpenses },
    { name: 'Net Cash Flow', amount: netCashFlow },
  ];

  return (
    <div className="h-96 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis tickFormatter={(value) => formatCurrency(value, currency)} />
          <Tooltip formatter={(value) => formatCurrency(Number(value), currency)} />
          <Legend />
          <Bar dataKey="amount" fill="#4F46E5" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};