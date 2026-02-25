import React from "react";
import "../styles.css";

export default function TicketItem({ ticket, dispatch }) {
  const priorityClass = {
    1: "priority-low",
    2: "priority-medium",
    3: "priority-high",
  };

  const { id, title, description, priority } = ticket;

  const handleDelete = () => {
    dispatch({ type: "DELETE_TICKET", payload: ticket.id });
  };

  return (
    <div className="ticket-item">
      <div className={`priority-dot ${priorityClass[priority]}`}></div>
      <h3>{title}</h3>
      <p>{description}</p>
      <button className="button" onClick={handleDelete}>
        Delete
      </button>

      <button
        className="button"
        onClick={() =>
          dispatch({ type: "SET_EDITING_TICKET", payload: ticket })
        }
      >
        Edit
      </button>
    </div>
  );
}
