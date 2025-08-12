import React, { useState } from "react";
import Table from "../Fields/Table/Table";
import "./Home.module.scss";
import SearchForm from "../Components/Search/SearchForm";

export default function Home() {
  const [formValues, setFromValues] = useState(null);

  const searchForm = (formvalues) => {
    setFromValues(formvalues);
  };

  return (
    <>
      <div className="container">
        <SearchForm onSearch={searchForm} />
        <Table data={formValues}></Table>
      </div>
    </>
  );
}

// { fruit: "Apple", price: 1.99, vendor: "FreshMart" },
// { fruit: "Banana", price: 0.89, vendor: "Green Valley" },
// { fruit: "Orange", price: 1.5, vendor: "Fruitopia" },
// { fruit: "Mango", price: 2.99, vendor: "Nature's Best" },
// { fruit: "Grapes", price: 3.25, vendor: "Daily Harvest" }
