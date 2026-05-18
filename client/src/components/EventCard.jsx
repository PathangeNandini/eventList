import { useEffect, useState } from "react";

function EventCard({ event, setPage, setSelectedEvent, role }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch(`http://localhost:5000/api/register/${event._id}`)
      .then(res => res.json())
      .then(data => setCount(data.count));
  }, [event._id]);

  return (
    <div className="card">
      <img
        src={
          event.image
            ? `http://localhost:5000/uploads/${event.image}`
            : "https://via.placeholder.com/300"
        }
        alt="event"
      />

      <div className="card-body">
        <h3>{event.title}</h3>
        <p className="date">📅 {event.date}</p>
        <p>📍 {event.location}</p>

        {role === "faculty" ? (
          <p><b>Registered: {count}</b></p>
        ) : (
          <button
            className="primary-btn"
            onClick={() => {
              setSelectedEvent(event);
              setPage("details");
            }}
          >
            View Details
          </button>
        )}
      </div>
    </div>
  );
}

export default EventCard;