import React, { useState, useEffect } from 'react';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import { saveExpensesToStorage, loadExpensesFromStorage } from '../utils/storage';
import { useToast } from '../hooks/use-toast';

const Index = () => {
  const [expenses, setExpenses] = useState([]);
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');
  const { toast } = useToast();

  // Load expenses from localStorage on component mount
  useEffect(() => {
    const savedExpenses = loadExpensesFromStorage();
    setExpenses(savedExpenses);
  }, []);

  // Save expenses to localStorage whenever expenses change
  useEffect(() => {
    saveExpensesToStorage(expenses);
  }, [expenses]);

  const addExpense = (title, amount, category) => {
    const newExpense = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      title,
      amount,
      category,
      date: new Date().toISOString()
    };

    setExpenses(prev => [newExpense, ...prev]);
    toast({
      title: "Expense Added",
      description: `${title} - ₹${amount.toFixed(2)} added successfully.`,
    });
  };

  const deleteExpense = (id) => {
    const expenseToDelete = expenses.find(expense => expense.id === id);
    setExpenses(prev => prev.filter(expense => expense.id !== id));
    
    if (expenseToDelete) {
      toast({
        title: "Expense Deleted",
        description: `${expenseToDelete.title} has been removed.`,
        variant: "destructive",
      });
    }
  };

  const editExpense = (id, updatedData) => {
    setExpenses(prev => prev.map(expense => 
      expense.id === id 
        ? { ...expense, ...updatedData }
        : expense
    ));
    
    toast({
      title: "Expense Updated",
      description: `${updatedData.title} has been updated successfully.`,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Expense Tracker</h1>
          <p className="text-lg text-gray-600">Track your expenses and manage your budget</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <ExpenseForm onAddExpense={addExpense} />
          </div>
          
          <div className="lg:col-span-2">
            <ExpenseList 
              expenses={expenses}
              onDeleteExpense={deleteExpense}
              onEditExpense={editExpense}
              filterCategory={filterCategory}
              setFilterCategory={setFilterCategory}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
