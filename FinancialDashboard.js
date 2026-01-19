import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, PiggyBank, CreditCard, ShoppingCart, Home, Zap, AlertCircle } from 'lucide-react';

const SmartBudget = () => {
  const [transactions, setTransactions] = useState([
    { id: 1, date: '2026-01-15', description: 'Grocery Store', amount: -127.43, category: 'Food' },
    { id: 2, date: '2026-01-14', description: 'Salary Deposit', amount: 3200.00, category: 'Income' },
    { id: 3, date: '2026-01-13', description: 'Electric Bill', amount: -89.50, category: 'Utilities' },
    { id: 4, date: '2026-01-12', description: 'Restaurant', amount: -45.20, category: 'Food' },
    { id: 5, date: '2026-01-10', description: 'Rent Payment', amount: -1200.00, category: 'Housing' },
    { id: 6, date: '2026-01-08', description: 'Online Shopping', amount: -156.78, category: 'Shopping' },
    { id: 7, date: '2026-01-05', description: 'Gas Station', amount: -52.30, category: 'Transportation' },
  ]);

  const [newTransaction, setNewTransaction] = useState({
    description: '',
    amount: '',
    category: 'Food'
  });

  const [aiInsights, setAiInsights] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [budget, setBudget] = useState({
    Food: 500,
    Utilities: 200,
    Shopping: 300,
    Transportation: 150,
    Housing: 1200
  });

  const categories = ['Food', 'Utilities', 'Shopping', 'Transportation', 'Housing', 'Income'];
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d'];

  const calculateSpending = () => {
    const spending = {};
    categories.forEach(cat => spending[cat] = 0);
    
    transactions.forEach(t => {
      if (spending[t.category] !== undefined) {
        spending[t.category] += Math.abs(t.amount);
      }
    });
    
    return spending;
  };

  const spending = calculateSpending();

  const pieData = Object.entries(spending)
    .filter(([cat]) => cat !== 'Income')
    .map(([name, value]) => ({ name, value: parseFloat(value.toFixed(2)) }));

  const budgetComparison = Object.entries(budget).map(([category, budgetAmount]) => ({
    category,
    budget: budgetAmount,
    spent: spending[category] || 0,
    remaining: budgetAmount - (spending[category] || 0)
  }));

  const totalIncome = transactions
    .filter(t => t.category === 'Income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.category !== 'Income')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1) : 0;

  const monthlyTrend = [
    { month: 'Sep', income: 3200, expenses: 2450 },
    { month: 'Oct', income: 3200, expenses: 2680 },
    { month: 'Nov', income: 3400, expenses: 2340 },
    { month: 'Dec', income: 3600, expenses: 2890 },
    { month: 'Jan', income: totalIncome, expenses: totalExpenses }
  ];

  const addTransaction = () => {
    if (newTransaction.description && newTransaction.amount) {
      const transaction = {
        id: transactions.length + 1,
        date: new Date().toISOString().split('T')[0],
        description: newTransaction.description,
        amount: parseFloat(newTransaction.amount),
        category: newTransaction.category
      };
      
      setTransactions([transaction, ...transactions]);
      setNewTransaction({ description: '', amount: '', category: 'Food' });
    }
  };

  const generateAIInsights = async () => {
    setIsAnalyzing(true);
    setAiInsights([]);

    const insights = [];

    // Overspending detection
    budgetComparison.forEach(item => {
      if (item.spent > item.budget) {
        const overspend = ((item.spent - item.budget) / item.budget * 100).toFixed(0);
        insights.push({
          type: 'warning',
          message: `You're ${overspend}% over budget in ${item.category}. Consider reducing spending in this category.`
        });
      }
    });

    // Savings opportunity
    if (parseFloat(savingsRate) < 20) {
      insights.push({
        type: 'tip',
        message: `Your savings rate is ${savingsRate}%. Try to increase it to 20% by reducing discretionary spending.`
      });
    } else {
      insights.push({
        type: 'success',
        message: `Great job! Your ${savingsRate}% savings rate is above the recommended 20%.`
      });
    }

    // Pattern detection
    const foodSpending = spending.Food || 0;
    if (foodSpending > budget.Food * 0.8) {
      insights.push({
        type: 'tip',
        message: 'You\'re approaching your food budget limit. Meal planning could help reduce costs.'
      });
    }

    // Trend analysis
    const lastMonthExpenses = monthlyTrend[monthlyTrend.length - 2].expenses;
    if (totalExpenses > lastMonthExpenses * 1.1) {
      insights.push({
        type: 'warning',
        message: 'Your expenses increased by over 10% from last month. Review recent purchases.'
      });
    }

    // Simulate AI processing time
    for (let i = 0; i < insights.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 500));
      setAiInsights(prev => [...prev, insights[i]]);
    }

    setIsAnalyzing(false);
  };

  const getInsightIcon = (type) => {
    switch(type) {
      case 'warning': return <AlertCircle className="text-yellow-500" size={20} />;
      case 'tip': return <Zap className="text-blue-500" size={20} />;
      case 'success': return <TrendingUp className="text-green-500" size={20} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                <DollarSign className="text-green-500" />
                SmartBudget
              </h1>
              <p className="text-gray-600 mt-1">AI-Powered Personal Finance Management</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Net Worth</p>
              <p className="text-3xl font-bold text-green-600">${(totalIncome - totalExpenses).toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Income</p>
                <p className="text-2xl font-bold text-green-600">${totalIncome.toFixed(2)}</p>
              </div>
              <TrendingUp className="text-green-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Expenses</p>
                <p className="text-2xl font-bold text-red-600">${totalExpenses.toFixed(2)}</p>
              </div>
              <TrendingDown className="text-red-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Savings Rate</p>
                <p className="text-2xl font-bold text-blue-600">{savingsRate}%</p>
              </div>
              <PiggyBank className="text-blue-500" size={32} />
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Spending by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Budget vs Actual</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={budgetComparison}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="budget" fill="#8884d8" name="Budget" />
                <Bar dataKey="spent" fill="#82ca9d" name="Spent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Trend */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">5-Month Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="income" stroke="#82ca9d" strokeWidth={2} name="Income" />
              <Line type="monotone" dataKey="expenses" stroke="#ff8042" strokeWidth={2} name="Expenses" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* AI Insights */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">AI Financial Insights</h2>
            <button
              onClick={generateAIInsights}
              disabled={isAnalyzing}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
            >
              {isAnalyzing ? 'Analyzing...' : 'Generate Insights'}
            </button>
          </div>
          
          <div className="space-y-3">
            {aiInsights.length === 0 && !isAnalyzing && (
              <p className="text-gray-500 italic">Click "Generate Insights" to get AI-powered financial recommendations</p>
            )}
            {isAnalyzing && aiInsights.length === 0 && (
              <div className="flex items-center gap-2 text-gray-600">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600"></div>
                Analyzing your spending patterns...
              </div>
            )}
            {aiInsights.map((insight, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg animate-fade-in">
                {getInsightIcon(insight.type)}
                <p className="text-gray-700">{insight.message}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Add Transaction */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Add Transaction</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Description"
              value={newTransaction.description}
              onChange={(e) => setNewTransaction({...newTransaction, description: e.target.value})}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="number"
              placeholder="Amount (negative for expense)"
              value={newTransaction.amount}
              onChange={(e) => setNewTransaction({...newTransaction, amount: e.target.value})}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <select
              value={newTransaction.category}
              onChange={(e) => setNewTransaction({...newTransaction, category: e.target.value})}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <button
              onClick={addTransaction}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Add Transaction
            </button>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Transactions</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-600">Date</th>
                  <th className="text-left py-3 px-4 text-gray-600">Description</th>
                  <th className="text-left py-3 px-4 text-gray-600">Category</th>
                  <th className="text-right py-3 px-4 text-gray-600">Amount</th>
                </tr>
              </thead>
              <tbody>
                {transactions.slice(0, 10).map(t => (
                  <tr key={t.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-700">{t.date}</td>
                    <td className="py-3 px-4 text-gray-700">{t.description}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                        {t.category}
                      </span>
                    </td>
                    <td className={`py-3 px-4 text-right font-semibold ${t.amount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      ${Math.abs(t.amount).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartBudget;