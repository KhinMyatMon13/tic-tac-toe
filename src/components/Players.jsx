import { useState } from "react";

export default function Players({ initialName, symbol, isActive }) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);

  function handleEditClick() {
    setIsEditing((editing) => !editing);
  }

  function handleChange(event) {
    setPlayerName(event.target.value);
  }

  let editedPlayerName = <span className="player-name">{playerName}</span>;
  let buttonName = "Edit";

  if (isEditing) {
    editedPlayerName = (
      <input
        type="text"
        required
        value={playerName}
        onChange={handleChange}
      ></input>
    );
    buttonName = "Save";
  }

  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {editedPlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}> {buttonName}</button>
    </li>
  );
}
