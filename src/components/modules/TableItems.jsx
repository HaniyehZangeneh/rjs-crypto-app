import chartUp from "../../assets/chart-up.svg";
import chartDown from "../../assets/chart-down.svg";
import styles from "./TableItems.module.css";
import { marketChartList } from "../../services/cryptoApi";
import { toast } from "react-toastify";

const symbols = {
  usd: "$",
  eur: "€",
  jpy: "¥",
};

function TableItems({ coin, currency, setChart }) {
  const {
    id,
    image,
    symbol,
    name,
    current_price,
    price_change_percentage_24h,
    total_volume,
  } = coin;

  const showChartHandler = async () => {
    try {
      const data = await fetch(marketChartList(id));
      const json = await data.json();
      setChart({ ...json, coin });
    } catch (error) {
      toast.error(error.message, {
        position: "top-center",
        theme: "dark",
      });
    }
  };

  return (
    <tr key={id}>
      <td className={styles.symbol} onClick={showChartHandler}>
        <img src={image} alt="" />
        <p>{symbol.toUpperCase()}</p>
      </td>
      <td>
        <h3>{name}</h3>
      </td>
      <td>
        {symbols[currency]} {current_price.toLocaleString()}
      </td>
      <td
        className={
          price_change_percentage_24h > 0 ? styles.success : styles.error
        }
      >
        {price_change_percentage_24h !== null &&
        price_change_percentage_24h !== undefined
          ? price_change_percentage_24h.toFixed(2) + " %"
          : "N/A"}
      </td>
      <td>
        {total_volume !== null && total_volume !== undefined
          ? total_volume.toLocaleString()
          : "N/A"}
      </td>
      <td>
        <img src={price_change_percentage_24h > 0 ? chartUp : chartDown} />
      </td>
    </tr>
  );
}

export default TableItems;
