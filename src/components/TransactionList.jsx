import TransactionCard from "./TransactionCard";
import "../styles/TransactionList.css";

const TransactionList = ({
  transactions,
  deleteTransaction,
}) => {
  return (
    <div className="transaction-list">

      {transactions.length === 0 ? (

        <h2>No Transactions Yet 💰</h2>

      ) : (

        transactions.map((transaction) => (

          <TransactionCard
            key={transaction.id}
            transaction={transaction}
            deleteTransaction={deleteTransaction}
          />

        ))

      )}

    </div>
  );
};

export default TransactionList;