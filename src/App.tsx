import React from 'react';
import { PlusCircle, DollarSign, CreditCard, Wallet, Plus, PenLine } from 'lucide-react';
import { Card } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { Table } from './components/ui/Table';
import { formatCurrency } from './utils/formatters';
import type { IncomeSource, Expense, Asset, Liability, CustomTable } from './types';

function App() {
  const [activeTab, setActiveTab] = React.useState<'income' | 'expenses' | 'assets' | 'liabilities'>('income');
  const [customTables, setCustomTables] = React.useState<CustomTable[]>([]);
  const [showNewTableModal, setShowNewTableModal] = React.useState(false);

  // Example data
  const incomeData: IncomeSource[] = [
    { id: '1', name: 'Salary', amount: 5000, type: 'salary', frequency: 'monthly' },
    { id: '2', name: 'Investments', amount: 1000, type: 'investment', frequency: 'monthly' },
  ];

  const expenseData: Expense[] = [
    { id: '1', name: 'Rent', amount: 1500, category: 'mortgage' },
    { id: '2', name: 'Car Payment', amount: 400, category: 'loan' },
  ];

  const incomeColumns = [
    { header: 'Name', accessor: 'name' as const },
    { header: 'Amount', accessor: 'amount' as const, render: formatCurrency },
    { header: 'Type', accessor: 'type' as const },
    { header: 'Frequency', accessor: 'frequency' as const },
  ];

  const expenseColumns = [
    { header: 'Name', accessor: 'name' as const },
    { header: 'Amount', accessor: 'amount' as const, render: formatCurrency },
    { header: 'Category', accessor: 'category' as const },
  ];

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
          <Button onClick={handleAddTable}>
            <PlusCircle className="w-4 h-4 mr-2" />
            Add New Table
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-green-50">
            <div className="flex items-center">
              <DollarSign className="w-8 h-8 text-green-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Total Income</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(6000)}</p>
              </div>
            </div>
          </Card>

          <Card className="bg-red-50">
            <div className="flex items-center">
              <CreditCard className="w-8 h-8 text-red-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Total Expenses</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(1900)}</p>
              </div>
            </div>
          </Card>

          <Card className="bg-blue-50">
            <div className="flex items-center">
              <Wallet className="w-8 h-8 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Net Cash Flow</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(4100)}</p>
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
                  <Button variant="outline" className="ml-2">
                    <PenLine className="w-4 h-4 mr-2 text-green-600" />
                    Edit
                  </Button>
                </div>
                <Table
                  columns={incomeColumns}
                  data={incomeData}
                  onRowClick={(item) => console.log('Clicked:', item)}
                />
                {getCustomTablesForType('income').map(table => (
                  <div key={table.id} className="mt-8">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-lg font-medium">{table.name}</h2>
                      <Button variant="outline" className="ml-2">
                        <PenLine className="w-4 h-4 mr-2 text-green-600" />
                        Edit
                      </Button>
                    </div>
                    <Table
                      columns={table.columns.map(col => ({
                        header: col.name,
                        accessor: col.name.toLowerCase() as any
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
                  <Button variant="outline" className="ml-2">
                    <PenLine className="w-4 h-4 mr-2 text-green-600" />
                    Edit
                  </Button>
                </div>
                <Table
                  columns={expenseColumns}
                  data={expenseData}
                  onRowClick={(item) => console.log('Clicked:', item)}
                />
                {getCustomTablesForType('expenses').map(table => (
                  <div key={table.id} className="mt-8">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-lg font-medium">{table.name}</h2>
                      <Button variant="outline" className="ml-2">
                        <PenLine className="w-4 h-4 mr-2 text-green-600" />
                        Edit
                      </Button>
                    </div>
                    <Table
                      columns={table.columns.map(col => ({
                        header: col.name,
                        accessor: col.name.toLowerCase() as any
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
                  <Button variant="outline" className="ml-2">
                    <PenLine className="w-4 h-4 mr-2 text-green-600" />
                    Edit
                  </Button>
                </div>
                {getCustomTablesForType('assets').map(table => (
                  <div key={table.id} className="mt-8">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-lg font-medium">{table.name}</h2>
                      <Button variant="outline" className="ml-2">
                        <PenLine className="w-4 h-4 mr-2 text-green-600" />
                        Edit
                      </Button>
                    </div>
                    <Table
                      columns={table.columns.map(col => ({
                        header: col.name,
                        accessor: col.name.toLowerCase() as any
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
                  <Button variant="outline" className="ml-2">
                    <PenLine className="w-4 h-4 mr-2 text-green-600" />
                    Edit
                  </Button>
                </div>
                {getCustomTablesForType('liabilities').map(table => (
                  <div key={table.id} className="mt-8">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-lg font-medium">{table.name}</h2>
                      <Button variant="outline" className="ml-2">
                        <PenLine className="w-4 h-4 mr-2 text-green-600" />
                        Edit
                      </Button>
                    </div>
                    <Table
                      columns={table.columns.map(col => ({
                        header: col.name,
                        accessor: col.name.toLowerCase() as any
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