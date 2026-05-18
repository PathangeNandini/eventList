import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import EventCard from "./components/EventCard";
import Login from "./Login";
import Signup from "./Signup";
import AddEvent from "./AddEvent";
import EventDetails from "./EventDetails";

function App() {
  const [events, setEvents] = useState([]);
  const [page, setPage] = useState("home");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [role, setRole] = useState(localStorage.getItem("role"));

  useEffect(() => {
    fetch("http://localhost:5000/api/events")
      .then(res => res.json())
      .then(data => setEvents(data));
  }, []);

  return (
    <div>
      {/* NAVBAR */}
      <Navbar setPage={setPage} setRole={setRole} role={role} />

      {/* PAGES */}
      {page === "login" && <Login setPage={setPage} setRole={setRole} />}
      {page === "signup" && <Signup setPage={setPage} />}
      {page === "add" && <AddEvent setPage={setPage} />}

      {page === "details" && (
        <EventDetails event={selectedEvent} setPage={setPage} />
      )}

      {/* HOME */}
      {page === "home" && (
        <>
          {role === "faculty" && (
            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <button
                className="add-btn"
                onClick={() => setPage("add")}
              >
                + Add Event
              </button>
            </div>
          )}

          <div className="grid">
            {events.map(e => (
              <EventCard
                key={e._id}
                event={e}
                setPage={setPage}
                setSelectedEvent={setSelectedEvent}
                role={role}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;