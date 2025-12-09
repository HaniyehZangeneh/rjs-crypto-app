import { useEffect, useState } from "react";
import { getSearchList } from "../../services/cryptoApi";
import { FidgetSpinner } from "react-loader-spinner";
import styles from "./Search.module.css";
import { toast } from "react-toastify";

function Search({ currency, setCurrency }) {
  const [query, setQuery] = useState("");
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setCoins([]);
    if (!query) {
      setIsLoading(false);
      return;
    }

    const getSearch = async () => {
      try {
        const res = await fetch(getSearchList(query));
        const json = await res.json();

        if (!res.ok) {
          if (res.status === 429) {
            alert("You've exceeded the rate limit");
            return;
          }
        } else {
          if (json.coins.length === 0) {
            alert("No coins found for your search");
          } else {
            console.log("Searched Coins", json.coins);
            setCoins(json.coins);
            setIsLoading(false);
          }
        }
      } catch (error) {
        toast.error(error.message, {
          position: "top-center",
          theme: "dark",
        });
      }
    };

    setIsLoading(true);
    getSearch();
  }, [query]);

  return (
    <div className={styles.searchBox}>
      <input
        type="text"
        placeholder="Search"
        value={query}
        onChange={(event) => setQuery(event.target.value.toLowerCase())}
      />
      <select
        value={currency}
        onChange={(event) => setCurrency(event.target.value)}
      >
        <option value="usd">USD</option>
        <option value="eur">EUR</option>
        <option value="jpy">JPY</option>
      </select>
      {!!query && (
        <div className={styles.searchResult}>
          {isLoading && (
            <FidgetSpinner
              backgroundColor="goldenrod"
              ballColors={["#fa4b68ff", "#1fc5f8ff", "#f36d13ff"]}
            />
          )}
          <ul>
            {!!coins.length &&
              coins.map((coin) => (
                <li key={coin.id}>
                  <img src={coin.thumb} alt={coin.name} />
                  <p>{coin.name}</p>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Search;
