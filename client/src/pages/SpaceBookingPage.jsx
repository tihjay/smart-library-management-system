import React from "react";
import { useState } from "react";

export default function SpaceBookingPage() {
  const [space, setSpace] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] =
    useState("");
  const [endTime, setEndTime] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      space,
      date,
      startTime,
      endTime,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Book a Study Space</h2>

      <select
        value={space}
        onChange={(e) => setSpace(e.target.value)}
      >
        <option value="">
          Select Space
        </option>
        <option value="Room A">
          Room A
        </option>
        <option value="Room B">
          Room B
        </option>
        <option value="Meeting Room">
          Meeting Room
        </option>
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="time"
        value={startTime}
        onChange={(e) =>
          setStartTime(e.target.value)
        }
      />

      <input
        type="time"
        value={endTime}
        onChange={(e) =>
          setEndTime(e.target.value)
        }
      />

      <button type="submit">
        Book Space
      </button>
    </form>
  );
}
