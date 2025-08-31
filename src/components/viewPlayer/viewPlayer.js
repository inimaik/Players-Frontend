import React, { useEffect, useState } from "react";

export default function ViewPlayer() {
  const [players, setPlayers] = useState([]);

  // Fetch players from API
  useEffect(() => {
    fetch("https://localhost:7228/api/Player/all") // adjust API endpoint
      .then((res) => res.json())
      .then((data) => setPlayers(data))
      .catch((err) => console.error("Error fetching players:", err));
  }, []);

  return (
    <div
      style={{
        padding: "20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h2>View Players</h2>
        {players.length === 0 ? (
          <p>No players found.</p>
        ) : (
          <table
            border="1"
            cellPadding="10"
            style={{ borderCollapse: "collapse" }}
          >
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>City</th>
                <th>Phone</th>
                <th>Played In</th>
                <th>Type</th>
                <th>Last Played For</th>
              </tr>
            </thead>
            <tbody>
              {players.map((player) => (
                <tr key={player.playerDetailId}>
                  <td>{player.playerDetailId}</td>
                  <td>{player.playerName}</td>
                  <td>{player.playerCity}</td>
                  <td>{player.phone}</td>
                  <td>{player.playedIn}</td>
                  <td>{player.playerType}</td>
                  <td>{player.lastPlayedFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
