import React, { useState } from "react";
import styles from "./Table.module.scss";
const Table = ({ ...props }) => {
  const { data } = props;
  const [sortData, setSort] = useState(null);
  // const rowheader = data && Object.keys(data);

  const handleSort = () => {
    const newSort = data ? data.sort((a, b) => a.price + b.price) : [];
    setSort(newSort);
  };
  return (
    <div className={styles.container_Table}>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            {/* {Object.keys((data) => {
              return (
                <th>
                  {data} <button onClick={handleSort}>Sort</button>
                </th>
              );
            })} */}
          </tr>
        </thead>
        <tbody>
          {data ? (
            [data].map((item, index) => (
              <tr key={index}>
                <td>{item.fruit}</td>
                <td>{item.price}</td>
                <td>{item.vendor}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td>No Data!</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
