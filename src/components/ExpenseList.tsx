import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import ExpenseItem from './ExpenseItem';
import { EXPENSE_CATEGORIES } from '../types/expense';

const ExpenseList = ({ 
  expenses, 
  onDeleteExpense, 
  onEditExpense,
  filterCategory,
  setFilterCategory,
  sortBy,
  setSortBy
}) => {
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const filteredExpenses = expenses.filter(expense => 
    filterCategory === 'all' || expense.category === filterCategory
  );

  const sortedExpenses = [...filteredExpenses].sort((a, b) => {
    switch (sortBy) {
      case 'date-desc':
        return new Date(b.date) - new Date(a.date);
      case 'date-asc':
        return new Date(a.date) - new Date(b.date);
      case 'amount-desc':
        return b.amount - a.amount;
      case 'amount-asc':
        return a.amount - b.amount;
      case 'title':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  const getCategoryStats = () => {
    const stats = {};
    expenses.forEach(expense => {
      if (!stats[expense.category]) {
        stats[expense.category] = { count: 0, total: 0 };
      }
      stats[expense.category].count++;
      stats[expense.category].total += expense.amount;
    });
    return stats;
  };

  const categoryStats = getCategoryStats();

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Summary Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Expense Summary</span>
            <span className="text-2xl font-bold text-green-600">
              ₹{totalAmount.toFixed(2)}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{expenses.length}</div>
              <div className="text-sm text-gray-500">Total Expenses</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">
                ₹{expenses.length > 0 ? (totalAmount / expenses.length).toFixed(2) : '0.00'}
              </div>
              <div className="text-sm text-gray-500">Average</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">
                ₹{expenses.length > 0 ? Math.max(...expenses.map(e => e.amount)).toFixed(2) : '0.00'}
              </div>
              <div className="text-sm text-gray-500">Highest</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">
                ₹{expenses.length > 0 ? Math.min(...expenses.map(e => e.amount)).toFixed(2) : '0.00'}
              </div>
              <div className="text-sm text-gray-500">Lowest</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Stats */}
      {Object.keys(categoryStats).length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Category Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {Object.entries(categoryStats).map(([category, stats]) => (
                <Badge key={category} variant="outline" className="p-2">
                  {category}: {stats.count} items (₹{stats.total.toFixed(2)})
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters and Sorting */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Filter by Category</label>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {EXPENSE_CATEGORIES.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Sort by</label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date-desc">Date (Newest First)</SelectItem>
                  <SelectItem value="date-asc">Date (Oldest First)</SelectItem>
                  <SelectItem value="amount-desc">Amount (Highest First)</SelectItem>
                  <SelectItem value="amount-asc">Amount (Lowest First)</SelectItem>
                  <SelectItem value="title">Title (A-Z)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {filterCategory !== 'all' && (
              <div className="flex items-end">
                <Button 
                  onClick={() => setFilterCategory('all')} 
                  variant="outline"
                >
                  Clear Filter
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Expense List */}
      <div className="space-y-4">
        {sortedExpenses.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <div className="text-gray-500 text-lg">
                  {expenses.length === 0 
                    ? "No expenses yet. Add your first expense above!" 
                    : "No expenses match the current filter."}
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          sortedExpenses.map((expense) => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onDelete={onDeleteExpense}
              onEdit={onEditExpense}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ExpenseList;