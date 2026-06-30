import "../styles/SummaryCards.css";

const SummaryCards = ({ transactions }) => {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const balance = income - expense;

  return (
    <div className="summary">

      <div className="card balance">
        <h3>💰 Balance</h3>
        <h2>${balance}</h2>
      </div>

      <div className="card income">
        <h3>🟢 Income</h3>
        <h2>${income}</h2>
      </div>

      <div className="card expense">
        <h3>🔴 Expense</h3>
        <h2>${expense}</h2>
      </div>

    </div>
  );
};

export default SummaryCards;