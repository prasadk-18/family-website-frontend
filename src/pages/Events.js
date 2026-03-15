import { useEffect, useState } from "react";
import { getEvents } from "../services/api";

function Events() {

  const [events, setEvents] = useState([]);

  useEffect(() => {
    getEvents().then(res => {
      console.log(res.data); // debug
      setEvents(res.data);
    });
  }, []);

  return (
    <div className="container">

      <h1 className="page-title">Family Events</h1>

      <div className="events-list">
  {events.map(event => (
    <div className="event-card" key={event.id}>

      {/* Left section: Date */}
      <div className="event-left">
        <div className="event-date">
          {new Date(event.eventDate).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short"
          })}
        </div>
      </div>

      {/* Right section: Event details */}
      <div className="event-right">
        <h2>{event.name}</h2>

        <p className="event-meta">⏰ {event.eventTime || "Time not specified"}</p>
        <p className="event-meta">📍 {event.venue || "Venue not specified"}</p>

        {event.additionalInfo && (
          <p className="event-info">🥳 {event.additionalInfo}</p>
        )}
      </div>

    </div>
  ))}
</div>

    </div>
  );
}

export default Events;