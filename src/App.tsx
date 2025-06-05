import React, { useState } from 'react';
import { PlusCircle, DollarSign, CreditCard, Wallet, Plus, BarChart } from 'lucide-react';
import { Card } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { Table } from './components/ui/Table';
import { FinancialChart } from './components/FinancialChart';
import { formatCurrency } from './utils/formatters';
import type { IncomeSource, Expense, Asset, Liability, CustomTable } from './types';

function App() {
  const [activeTab, setActiveTab] = React.useState<'income' | 'expenses' | 'assets' | 'liabilities'>('income');
  const [customTables, setCustomTables] = React.useState<CustomTable[]>([]);
  const [showNewTableModal, setShowNewTableModal] = React.useState(false);
  const [showChart, setShowChart] = useState(false);
  
  const [incomeData, setIncomeData] = useState<IncomeSource[]>([
    { id: '1', name: 'Salary', amount: 5000, type: 'salary', frequency: '12 months' },
    { id: '2', name: 'Investments', amount: 1000, type: 'investment', frequency: 'yearly' },
  ]);

  const [expenseData, setExpenseData] = useState<Expense[]>([
    { id: '1', name: 'Rent', amount: 1500, category: 'mortgage' },
    { id: '2', name: 'Car Payment', amount: 400, category: 'loan' },
  ]);

  const totalIncome = incomeData.reduce((sum, item) => sum + item.amount, 0);
  const totalExpenses = expenseData.reduce((sum, item) => sum + item.amount, 0);
  const netCashFlow = totalIncome - totalExpenses;

  const incomeColumns = [
    { header: 'Name', accessor: 'name' as const, editable: true },
    { header: 'Amount', accessor: 'amount' as const, render: formatCurrency, editable: true, type: 'number' },
    { header: 'Type', accessor: 'type' as const, editable: true },
    { header: 'Frequency', accessor: 'frequency' as const, editable: true },
  ];

  const expenseColumns = [
    { header: 'Name', accessor: 'name' as const, editable: true },
    { header: 'Amount', accessor: 'amount' as const, render: formatCurrency, editable: true, type: 'number' },
    { header: 'Category', accessor: 'category' as const, editable: true },
  ];

  const handleIncomeUpdate = (oldItem: IncomeSource, newItem: IncomeSource) => {
    setIncomeData(incomeData.map(item => item.id === oldItem.id ? newItem : item));
  };

  const handleExpenseUpdate = (oldItem: Expense, newItem: Expense) => {
    setExpenseData(expenseData.map(item => item.id === oldItem.id ? newItem : item));
  };

  const handleAddTable = () => {
    setShowNewTableModal(true);
  };

  const getCustomTablesForType = (type: 'income' | 'expenses' | 'assets' | 'liabilities') => {
    return customTables.filter(table => table.type === type);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Financial Dashboard</h1>
          <div className="flex gap-2">
            <Button onClick={() => setShowChart(!showChart)}>
              <BarChart className="w-4 h-4 mr-2" />
              {showChart ? 'Hide Chart' : 'Show Chart'}
            </Button>
            <Button onClick={handleAddTable}>
              <PlusCircle className="w-4 h-4 mr-2" />
              Add New Table
            </Button>
          </div>
        </div>

        {showChart && (
          <div className="mb-8">
            <Card>
              <FinancialChart incomeData={incomeData} expenseData={expenseData} />
            </Card>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-green-50">
            <div className="flex items-center">
              <DollarSign className="w-8 h-8 text-green-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Total Income</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalIncome)}</p>
              </div>
            </div>
          </Card>

          <Card className="bg-red-50">
            <div className="flex items-center">
              <CreditCard className="w-8 h-8 text-red-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Total Expenses</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalExpenses)}</p>
              </div>
            </div>
          </Card>

          <Card className={netCashFlow >= 0 ? "bg-green-50" : "bg-red-50"}>
            <div className="flex items-center">
              <Wallet className={`w-8 h-8 ${netCashFlow >= 0 ? "text-green-600" : "text-red-600"} mr-3`} />
              <div>
                <p className="text-sm text-gray-600">Net Cash Flow</p>
                <p className={`text-2xl font-bold ${netCashFlow >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {formatCurrency(netCashFlow)}
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              {(['income', 'expenses', 'assets', 'liabilities'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`
                    py-4 px-6 text-sm font-medium capitalize
                    ${activeTab === tab
                      ? 'border-b-2 border-blue-500 text-blue-600'
                      : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'income' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-medium">Default Income Table</h2>
                </div>
                <Table
                  columns={incomeColumns}
                  data={incomeData}
                  onRowClick={(item) => console.log('Clicked:', item)}
                  onRowUpdate={handleIncomeUpdate}
                />
                {getCustomTablesForType('income').map(table => (
                  <div key={table.id} className="mt-8">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-lg font-medium">{table.name}</h2>
                    </div>
                    <Table
                      columns={table.columns.map(col => ({
                        header: col.name,
                        accessor: col.name.toLowerCase() as any,
                        editable: true
                      }))}
                      data={table.rows}
                      onRowClick={(item) => console.log('Clicked:', item)}
                    />
                  </div>
                ))}
                <Button className="mt-4" onClick={() => handleAddTable()}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Income Table
                </Button>
              </div>
            )}
            {activeTab === 'expenses' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-medium">Default Expenses Table</h2>
                </div>
                <Table
                  columns={expenseColumns}
                  data={expenseData}
                  onRowClick={(item) => console.log('Clicked:', item)}
                  onRowUpdate={handleExpenseUpdate}
                />
                {getCustomTablesForType('expenses').map(table => (
                  <div key={table.id} className="mt-8">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-lg font-medium">{table.name}</h2>
                    </div>
                    <Table
                      columns={table.columns.map(col => ({
                        header: col.name,
                        accessor: col.name.toLowerCase() as any,
                        editable: true
                      }))}
                      data={table.rows}
                      onRowClick={(item) => console.log('Clicked:', item)}
                    />
                  </div>
                ))}
                <Button className="mt-4" onClick={() => handleAddTable()}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Expense Table
                </Button>
              </div>
            )}
            {activeTab === 'assets' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-medium">Assets</h2>
                </div>
                {getCustomTablesForType('assets').map(table => (
                  <div key={table.id} className="mt-8">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-lg font-medium">{table.name}</h2>
                    </div>
                    <Table
                      columns={table.columns.map(col => ({
                        header: col.name,
                        accessor: col.name.toLowerCase() as any,
                        editable: true
                      }))}
                      data={table.rows}
                      onRowClick={(item) => console.log('Clicked:', item)}
                    />
                  </div>
                ))}
                <Button className="mt-4" onClick={() => handleAddTable()}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Asset Table
                </Button>
              </div>
            )}
            {activeTab === 'liabilities' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-medium">Liabilities</h2>
                </div>
                {getCustomTablesForType('liabilities').map(table => (
                  <div key={table.id} className="mt-8">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-lg font-medium">{table.name}</h2>
                    </div>
                    <Table
                      columns={table.columns.map(col => ({
                        header: col.name,
                        accessor: col.name.toLowerCase() as any,
                        editable: true
                      }))}
                      data={table.rows}
                      onRowClick={(item) => console.log('Clicked:', item)}
                    />
                  </div>
                ))}
                <Button className="mt-4" onClick={() => handleAddTable()}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Liability Table
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;