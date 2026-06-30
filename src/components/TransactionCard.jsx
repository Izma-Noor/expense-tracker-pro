import "../styles/TransactionCard.css";

const TransactionCard = ({
  transaction,
  deleteTransaction,
}) => {
  return (
    <div
      className={`transaction-card ${transaction.type}`}
    >
      <div>
        <h3>{transaction.title}</h3>

        <p>
          ${transaction.amount}
        </p>

        <small>
          {transaction.type.toUpperCase()}
        </small>
      </div>

      <button
        className="delete-btn"
        onClick={() =>
          deleteTransaction(transaction.id)
        }
      >
        Delete
      </button>
    </div>
  );
};

export default TransactionCard;