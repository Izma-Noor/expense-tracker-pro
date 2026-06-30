import { useState } from "react";
import "../styles/TransactionForm.css";

const TransactionForm = ({ addTransaction }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");

  const handleSubmit = () => {
    if (title.trim() === "" || amount === "") return;

    const newTransaction = {
      id: Date.now(),
      title,
      amount: Number(amount),
      type,
    };

    addTransaction(newTransaction);

    setTitle("");
    setAmount("");
    setType("expense");
  };

  return (
    <div className="transaction-form">

      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <button onClick={handleSubmit}>
        Add Transaction
      </button>

    </div>
  );
};

export default TransactionForm;