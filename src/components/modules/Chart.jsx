import { useState } from "react";
import styles from "./Chart.module.css";
import { convertData } from "../../helper/convertData";
import ChartComponenet from "./ChartComponenet";

function Chart({ setChart, chart }) {
  const [type, setType] = useState("prices");
  console.log("Chart", chart);

  const changeTypeHandler = (event) => {
    if (event.target.tagName !== "BUTTON") return;
    const type = event.target.innerText.toLowerCase().replace(" ", "_");
    setType(type);
  };

  return (
    <div className={styles.container}>
      <span className={styles.cross} onClick={() => setChart(false)}>
        X
      </span>
      <div className={styles.chart}>
        <div className={styles.name}>
          <img src={chart.coin.image} alt="" />
          <h4>{chart.coin.name}</h4>
        </div>
        <div className={styles.graph}>
          <ChartComponenet data={convertData(chart, type)} type={type} />
        </div>
        <div className={styles.type} onClick={changeTypeHandler}>
          <button className={type === "prices" ? styles.selected : null}>
            Prices
          </button>
          <button className={type === "total_volumes" ? styles.selected : null}>
            Total Volumes
          </button>
          <button className={type === "market_caps" ? styles.selected : null}>
            Market Caps
          </button>
        </div>
        <div className={styles.details}>
          <div>
            <p>Prices : </p>
            <span>${chart.coin.current_price}</span>
          </div>
          <div>
            <p>ATH : </p>
            <span>${chart.coin.ath}</span>
          </div>
          <div>
            <p>Market Cap : </p>
            <span>{chart.coin.market_cap.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chart;
