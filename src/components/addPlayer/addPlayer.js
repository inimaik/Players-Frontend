import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddPlayer() {
  const [formData, setFormData] = useState({
    playerDetailId: 0,
    playerName: "",
    playerCity: "",
    phone: "",
    playedIn: "",
    playerType: "",
    lastPlayedFor: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    let errs = {};
    if (!formData.playerName) errs.playerName = "Player Name is required";
    if (!formData.playerCity) errs.playerCity = "Player City is required";
    if (!formData.phone) errs.phone = "Phone is required";
    else if (!/^\d{10}$/.test(formData.phone))
      errs.phone = "Phone must be 10 digits";
    if (!formData.playedIn) errs.playedIn = "Played In is required";
    if (!formData.playerType) errs.playerType = "Player Type is required";
    if (!formData.lastPlayedFor)
      errs.lastPlayedFor = "Last Played For is required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      try {
        let res = await fetch("https://localhost:7228/api/Player/add", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (res.ok) {
          console.log("Player added successfully"); // ✅ per instructions
          setFormData({
            playerDetailId: 0,
            playerName: "",
            playerCity: "",
            phone: "",
            playedIn: "",
            playerType: "",
            lastPlayedFor: "",
          });
          navigate("/view-players");
        } else {
          console.error("Failed to add player");
        }
      } catch (err) {
        console.error("Error:", err);
      }
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h2>Add Player</h2>
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            alignItems: "center",
          }}
        >
          {/* Player Name */}
          <label
            style={{
              display: "flex",
              flexDirection: "column",
              textAlign: "left",
            }}
          >
            Player Name *
            <input
              type="text"
              value={formData.playerName}
              onChange={(e) =>
                setFormData({ ...formData, playerName: e.target.value })
              }
            />
          </label>
          {errors.playerName && (
            <p style={{ color: "red", margin: 0 }}>{errors.playerName}</p>
          )}

          {/* Player City */}
          <label
            style={{
              display: "flex",
              flexDirection: "column",
              textAlign: "left",
            }}
          >
            Player City *
            <input
              type="text"
              value={formData.playerCity}
              onChange={(e) =>
                setFormData({ ...formData, playerCity: e.target.value })
              }
            />
          </label>
          {errors.playerCity && (
            <p style={{ color: "red", margin: 0 }}>{errors.playerCity}</p>
          )}

          {/* Phone */}
          <label
            style={{
              display: "flex",
              flexDirection: "column",
              textAlign: "left",
            }}
          >
            Phone *
            <input
              type="text"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
          </label>
          {errors.phone && (
            <p style={{ color: "red", margin: 0 }}>{errors.phone}</p>
          )}

          {/* Played In */}
          <label
            style={{
              display: "flex",
              flexDirection: "column",
              textAlign: "left",
            }}
          >
            Played In *
            <input
              type="text"
              value={formData.playedIn}
              onChange={(e) =>
                setFormData({ ...formData, playedIn: e.target.value })
              }
            />
          </label>
          {errors.playedIn && (
            <p style={{ color: "red", margin: 0 }}>{errors.playedIn}</p>
          )}

          {/* Player Type */}
          <label
            style={{
              display: "flex",
              flexDirection: "column",
              textAlign: "left",
            }}
          >
            Player Type *
            <select
              value={formData.playerType}
              onChange={(e) =>
                setFormData({ ...formData, playerType: e.target.value })
              }
              style={{
                width: "175px", // same as inputs
                padding: "3px", // same padding// optional, match input font
              }}
            >
              <option value="">Select Type</option>
              <option value="Batsman">Batsman</option>
              <option value="Bowler">Bowler</option>
              <option value="All-Rounder">All-Rounder</option>
              <option value="Wicket-Keeper">Wicket-Keeper</option>
            </select>
          </label>
          {errors.playerType && (
            <p style={{ color: "red", margin: 0 }}>{errors.playerType}</p>
          )}

          {/* Last Played For */}
          <label
            style={{
              display: "flex",
              flexDirection: "column",
              textAlign: "left",
            }}
          >
            Last Played For *
            <input
              type="text"
              value={formData.lastPlayedFor}
              onChange={(e) =>
                setFormData({ ...formData, lastPlayedFor: e.target.value })
              }
            />
          </label>
          {errors.lastPlayedFor && (
            <p style={{ color: "red", margin: 0 }}>{errors.lastPlayedFor}</p>
          )}

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}
