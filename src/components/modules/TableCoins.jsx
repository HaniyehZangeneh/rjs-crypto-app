import TableItems from "./TableItems";
import styles from "./TableCoins.module.css";
import { FidgetSpinner } from "react-loader-spinner";

function TableCoins({ coins, isLoading, currency, setChart }) {
  console.log("Coins", coins);

  return (
    <div className={styles.container}>
      {isLoading ? (
        <FidgetSpinner
          backgroundColor="goldenrod"
          ballColors={["#fa4b68ff", "#1fc5f8ff", "#f36d13ff"]}
        />
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Coin</th>
              <th>Name</th>
              <th>Price</th>
              <th>24h</th>
              <th>Total Volume</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {!!coins.length &&
              coins.map((coin) => (
                <TableItems
                  key={coin.id}
                  coin={coin}
                  currency={currency}
                  setChart={setChart}
                />
              ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TableCoins;
