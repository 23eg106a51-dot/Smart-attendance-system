import React, { useEffect, useState } from "react";
import axios from "axios";

const Crypto = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch crypto data
  const fetchCrypto = async () => {
    try {
      const response = await axios.get(
        "https://api.coingecko.com/api/v3/coins/markets",
        {
          params: {
            vs_currency: "usd",
            order: "market_cap_desc",
            per_page: 10,
            page: 1,
            sparkline: false,
          },
        }
      );
      setCoins(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching crypto data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCrypto();
  }, []);

  return (
    <div className="crypto-container">
      <h2>Crypto Market</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Coin</th>
              <th>Price (USD)</th>
              <th>Market Cap</th>
            </tr>
          </thead>

          <tbody>
            {coins.map((coin) => (
              <tr key={coin.id}>
                <td>{coin.market_cap_rank}</td>
                <td>
                  <img
                    src={coin.image}
                    alt={coin.name}
                    width="25"
                    style={{ marginRight: "10px" }}
                  />
                  {coin.name}
                </td>
                <td>${coin.current_price}</td>
                <td>${coin.market_cap.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Crypto;