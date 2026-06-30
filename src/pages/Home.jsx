import { useState, useEffect } from "react";
import { toast } from "react-toastify";

import Navbar from "../components/Navbar";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import SummaryCards from "../components/SummaryCards";
import SearchBar from "../components/SearchBar";
import FilterButtons from "../components/FilterButtons";
import Charts from "../components/Charts";

const Home = ({ darkMode, setDarkMode }) => {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions =
      localStorage.getItem("transactions");

    return savedTransactions
      ? JSON.parse(savedTransactions)
      : [];
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const addTransaction = (transaction) => {
    setTransactions([
      ...transactions,
      transaction,
    ]);

    toast.success("Transaction Added!");
  };

  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter(
        (transaction) =>
          transaction.id !== id
      )
    );

    toast.error("Transaction Deleted!");
  };

  const filteredTransactions =
    transactions.filter((item) => {
      const matchSearch =
        item.title
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchFilter =
        filter === "all" ||
        item.type === filter;

      return matchSearch && matchFilter;
    });

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div
        style={{
          textAlign: "center",
          marginTop: "80px",
        }}
      >
        <h1>💰 Expense Tracker Pro</h1>

        <p>
          Manage your income and expenses easily.
        </p>

        <TransactionForm
          addTransaction={addTransaction}
        />

        <SummaryCards
          transactions={transactions}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterButtons
          filter={filter}
          setFilter={setFilter}
        />

        <TransactionList
          transactions={filteredTransactions}
          deleteTransaction={deleteTransaction}
        />

        <Charts
          transactions={transactions}
        />
      </div>
    </>
  );
};

export default Home;