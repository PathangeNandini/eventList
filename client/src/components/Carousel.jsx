import { useEffect, useState } from "react";

function Carousel({ events, setPage, setSelectedEvent }) {
  const [index, setIndex] = useState(0);

  // Auto slide every 5 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % events.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [events.length]);

  if (!events.length) return null;

  const event = events[index];

  return (
    <div className="carousel">

      <img
        src={
          event.image
            ? `http://localhost:5000/uploads/${event.image}`
            : "https://via.placeholder.com/800"
        }
        alt="event"
        className="carousel-img"
      />

      <div className="carousel-overlay">
        <h2>{event.title}</h2>
        <p>{event.location}</p>

        <button
          className="primary-btn"
          onClick={() => {
            setSelectedEvent(event);
            setPage("details");
          }}
        >
          View Event
        </button>
      </div>

    </div>
  );
}

export default Carousel;