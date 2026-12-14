import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:5000/api';

export default function App() {
  const [item, setItem] = useState('');
  const [cost, setCost] = useState('');
  const [expenses, setExpenses] = useState([]);
  const [products, setProducts] = useState([]);
  const [isAutoFilled, setIsAutoFilled] = useState(false);
  const [error, setError] = useState('');

  // Load saved expenses and product price memory on startup
  useEffect(() => {
    const loadData = async () => {
      try {
        const [expensesRes, productsRes] = await Promise.all([
          axios.get(`${API_URL}/expenses`),
          axios.get(`${API_URL}/products`),
        ]);
        setExpenses(expensesRes.data);
        setProducts(productsRes.data);
      } catch (err) {
        setError('Could not connect to backend. Make sure server.js is running.');
      }
    };
    loadData();
  }, []);

  // Auto-fill cost when a known product name is typed or chosen
  const handleItemChange = (value) => {
    setItem(value);
    const matchedProduct = products.find(
      (p) => p.name === value.trim().toLowerCase()
    );

    if (matchedProduct) {
      setCost(String(matchedProduct.defaultCost));
      setIsAutoFilled(true);
    } else {
      setIsAutoFilled(false);
    }
  };

  // Allow user to override the auto-filled cost for this entry
  const handleCostChange = (value) => {
    setCost(value);
    setIsAutoFilled(false);
  };

  // Submit item + cost to backend
  const handleAddExpense = async (e) => {
    e.preventDefault();
    setError('');

    if (!item.trim() || cost === '') return;

    try {
      const res = await axios.post(`${API_URL}/expenses`, {
        item: item.trim(),
        cost: Number(cost),
      });

      setExpenses([res.data.expense, ...expenses]);

      const otherProducts = products.filter((p) => p._id !== res.data.product._id);
      setProducts([...otherProducts, res.data.product]);

      setItem('');
      setCost('');
      setIsAutoFilled(false);
    } catch (err) {
      setError('Failed to add expense. Check your inputs and server connection.');
    }
  };

  const handleDeleteExpense = async (id) => {
    try {
      await axios.delete(`${API_URL}/expenses/${id}`);
      setExpenses(expenses.filter((entry) => entry._id !== id));
    } catch (err) {
      setError('Failed to delete expense.');
    }
  };

  const totalExpense = expenses.reduce((sum, entry) => sum + entry.cost, 0);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleAddExpense} className="expense-form">
        <div className="input-group">
          <input
            type="text"
            list="saved-products"
            placeholder="Item name (e.g., Coffee)"
            value={item}
            onChange={(e) => handleItemChange(e.target.value)}
            required
          />
          <datalist id="saved-products">
            {products.map((p) => (
              <option key={p._id} value={p.displayName} />
            ))}
          </datalist>
        </div>

        <div className="input-group">
          <input
            type="number"
            min="0"
            step="any"
            placeholder="Cost (₹)"
            value={cost}
            onChange={(e) => handleCostChange(e.target.value)}
            required
          />
        </div>

        <button type="submit">Add</button>
      </form>

      {isAutoFilled && (
        <p className="hint">
          Saved price auto-filled — you can edit the cost before clicking Add.
        </p>
      )}

      <div className="total-card">
        <span>Total Expense</span>
        <strong>₹{totalExpense.toFixed(2)}</strong>
      </div>

      {expenses.length === 0 ? (
        <p className="empty">No expenses added yet. Add your first item above.</p>
      ) : (
        <table className="expense-table">
          <thead>
            <tr>
              <th>Item</th>
              <th className="right">Cost</th>
              <th className="center">Action</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((entry) => (
              <tr key={entry._id}>
                <td>{entry.item}</td>
                <td className="right">₹{entry.cost.toFixed(2)}</td>
                <td className="center">
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => handleDeleteExpense(entry._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}