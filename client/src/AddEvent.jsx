import { useState } from "react";

function AddEvent({ setPage }) {

  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    date: ""   // 🔥 added date
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.title || !form.location || !form.date) {
      alert("Please fill all required fields ❌");
      return;
    }

    const data = new FormData();

    data.append("title", form.title);
    data.append("description", form.description);
    data.append("location", form.location);
    data.append("date", form.date);   // 🔥 important
    data.append("image", image);

    fetch("http://localhost:5000/api/events", {
      method: "POST",
      body: data
    })
      .then(res => res.json())
      .then(() => {
        alert("Event Added Successfully 🎉");
        setPage("home");
      })
      .catch(() => alert("Error adding event ❌"));
  };

  return (
    <div className="form-box">
      <h2>Add Event</h2>

      <input
        name="title"
        placeholder="Event Title"
        onChange={handleChange}
      />

      <input
        name="location"
        placeholder="Location"
        onChange={handleChange}
      />

      {/* 🔥 DATE FIELD */}
      <input
        name="date"
        type="date"
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Description"
        onChange={handleChange}
      ></textarea>

      {/* IMAGE UPLOAD */}
      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <button className="primary-btn" onClick={handleSubmit}>
        Add Event
      </button>

      <button
        className="secondary-btn"
        onClick={() => setPage("home")}
      >
        Back
      </button>
    </div>
  );
}

export default AddEvent;