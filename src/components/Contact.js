import React, { useState } from "react";

export default function Contact({ handleSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const onChangeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const onSubmitHandler = (e) => {
    e.preventDefault();
    handleSubmit(e);
    setFormData({ name: "", email: "", message: "" }); // Clear form after submit
  };

  return (
    <section id="contact" className="py-5" style={{ backgroundColor: "#f8fafc" }}>
      <div className="container">
        <h1 className="text-center mb-4 fw-bold">Contact Me</h1>
        <p className="text-center text-muted mb-5">
          Have a question or want to work together? Fill out the form below and I’ll get back to you soon.
        </p>
        <div className="row justify-content-center">
          <div className="col-md-8">
            <form
              onSubmit={onSubmitHandler}
              className="p-4 rounded shadow"
              style={{ backgroundColor: "white" }}
            >
              {/* Name */}
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-semibold">
                  Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={onChangeHandler}
                  required
                  style={{
                    border: "1px solid #ccc",
                    borderRadius: "6px",
                    padding: "10px",
                  }}
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold">
                  Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={onChangeHandler}
                  required
                  style={{
                    border: "1px solid #ccc",
                    borderRadius: "6px",
                    padding: "10px",
                  }}
                />
              </div>

              {/* Message */}
              <div className="mb-3">
                <label htmlFor="message" className="form-label fw-semibold">
                  Message
                </label>
                <textarea
                  className="form-control"
                  id="message"
                  rows="4"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={onChangeHandler}
                  required
                  style={{
                    border: "1px solid #ccc",
                    borderRadius: "6px",
                    padding: "10px",
                  }}
                ></textarea>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn w-100 fw-bold"
                style={{
                  backgroundColor: "#2563eb",
                  color: "white",
                  borderRadius: "6px",
                  padding: "10px",
                  transition: "background-color 0.3s ease",
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "#2563eb")}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
