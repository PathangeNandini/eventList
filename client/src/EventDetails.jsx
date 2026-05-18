function EventDetails({ event, setPage }) {
  if (!event) return <h2>No Event Selected</h2>;

  const handleRegister = () => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("Please login first");
      return;
    }

    fetch("http://localhost:5000/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId,
        eventId: event._id
      })
    })
      .then(res => res.json())
      .then(data => alert(data));
  };

  return (
    <div className="details-container">
      <div className="details-card">
        <img
          src={
            event.image
              ? `http://localhost:5000/uploads/${event.image}`
              : "https://via.placeholder.com/400"
          }
          alt="event"
          className="details-img"
        />

        <h2>{event.title}</h2>
        <p>{event.description}</p>
        <p><b>📍 Location:</b> {event.location}</p>
        <p><b>📅 Date:</b> {event.date}</p>

        <button className="primary-btn" onClick={handleRegister}>
          Register
        </button>

        <button
          className="secondary-btn"
          onClick={() => setPage("home")}
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default EventDetails;