import React from "react";
import Opening from "../components/Opening";
import News from "../components/News";
import classes from "../components/Contactus.module.css";
export default function Firstpage() {
  return (
    <>
      <Opening />
      <News />
      <div className={classes.lineofC}></div>
      <section id="contact" className={classes.contact}>
        <h2>Contact us:</h2>
        <div className={classes.contactcontainer}>
          <form style={{ maxWidth: "800px" }}>
            <div className="form-group">
              <label htmlFor="exampleInputEmail1">Email address</label>
              <input
                type="email"
                className="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
                placeholder="Enter email"
              />
              <small
                id="emailHelp"
                className="form-text "
                style={{ color: "white" }}
              >
                We'll never share your email with anyone else.
              </small>
            </div>
            <textarea type="text" className={classes.say} />
            <div class="col-12">
              <button class="btn btn-primary" type="submit">
                Submit{" "}
              </button>
            </div>
          </form>

          <div className={classes.socialMedia}>
            <p>
              Facebook:&nbsp; &nbsp;
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i
                  className="fa-brands fa-square-facebook"
                  style={{ color: "#FFD43B", fontSize: "24px" }}
                ></i>
              </a>
            </p>
            <p>
              Instagram:&nbsp;&nbsp;&nbsp;
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i
                  className="fa-brands fa-square-instagram"
                  style={{ color: "#FFD43B", fontSize: "24px" }}
                ></i>
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
