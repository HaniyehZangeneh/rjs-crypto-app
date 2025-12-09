import { useEffect, useState } from "react";
import TableCoins from "../modules/TableCoins";
import { getCoinsList } from "../../services/cryptoApi";
import Pagination from "../modules/Pagination";
import Search from "../modules/Search";
import Chart from "../modules/Chart";
import { ToastContainer, toast } from "react-toastify";

function HomePage() {
  const [coins, setCoins] = useState([]);
  const [page, setPage] = useState(1);
  const [currency, setCurrency] = useState("usd");
  const [isLoading, setIsLoading] = useState(false);
  const [chart, setChart] = useState(false);

  useEffect(() => {
    const getCoins = async () => {
      try {
        const data = await fetch(getCoinsList(page, currency));
        const json = await data.json();
        setCoins(json);
        setIsLoading(false);
      } catch (error) {
        toast.error(error.message, {
          position: "top-center",
          theme: "dark",
        });
      }
    };
    setIsLoading(true);
    getCoins();
  }, [page, currency]);

  return (
    <div>
      <Search currency={currency} setCurrency={setCurrency} />
      <TableCoins
        coins={coins}
        isLoading={isLoading}
        currency={currency}
        setChart={setChart}
      />
      <Pagination page={page} setPage={setPage} />
      {!!chart && <Chart chart={chart} setChart={setChart} />}
      <ToastContainer />
    </div>
  );
}

export default HomePage;
