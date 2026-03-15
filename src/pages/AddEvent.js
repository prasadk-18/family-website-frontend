import { useState } from "react";
import { addEvent } from "../services/api";

function AddEvent() {

  const [event, setEvent] = useState({});

  const handleChange = (e) => {
    setEvent({ ...event, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    addEvent(event);
    alert("Event Added Successfully");
  };

  return (
    <div className="container">

      <h1 className="page-title">Add Event</h1>

      <div className="form-container">

        <form onSubmit={submit}>

          <div className="form-group">
            <label>Event Name</label>
            <input name="name" onChange={handleChange} required placeholder="Enter event name"/>
          </div>

          <div className="form-group">
            <label>Date</label>
            <input type="date" name="eventDate" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Time</label>
            <input type="time" name="eventTime" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Venue</label>
            <input name="venue" onChange={handleChange} placeholder="Enter event venue"/>
          </div>

          <div className="form-group">
            <label>Additional Info</label>
            <textarea name="additionalInfo" onChange={handleChange} placeholder="extra details"></textarea>
          </div>

          <button className="primary-btn">Add Event</button>

        </form>

      </div>

    </div>
  );
}

export default AddEvent;