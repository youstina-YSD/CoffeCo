import React from "react";
import classes from "./Login.module.css";
export default function Login() {
  return (
    <>
      <div className={classes.whitespace}></div>
      <video autoPlay loop muted className={classes.videoooo}>
        <source src="video-coffee.mp4" type="video/mp4" />
      </video>
      <form
        className="mx-auto mt-5"
        style={{
          maxWidth: "800px",
          position: "relative",
          zIndex: "1",
          marginTop: "15%", // يخلي الفورم ينزل تحت شوية
          background: "rgba(0,0,0,0.5)", // خلفية شفافة بسيطة
          padding: "20px",
          borderRadius: "10px",
          color: "white",
        }}
      >
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
          />
          <div id="emailHelp" className="form-text" style={{ color: "white" }}>
            We'll never share your email with anyone else.
          </div>
        </div>

        <div className="mb-3">
          <label
            htmlFor="exampleInputPassword1"
            className="form-label"
            style={{ color: "white" }}
          >
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="exampleInputPassword1"
          />
        </div>

        <div className="mb-3 form-check">
          <input
            type="checkbox"
            className="form-check-input"
            id="exampleCheck1"
          />
          <label className="form-check-label" htmlFor="exampleCheck1">
            Check me out
          </label>
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </>
  );
}
