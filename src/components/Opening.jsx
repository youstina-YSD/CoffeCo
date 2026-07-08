import React from "react";
import classes from "./Opening.module.css";
import { Link } from "react-router-dom";
export default function Opening() {
  return (
    <>
      <div className={classes.opening}>
        <img src="pexels-ekrulila-32416016.jpg" alt="kitchen" />
        <div className={classes.overlaytext}>
          <Link to="/products">
            Shop now
            <i
              className="fa-solid fa-chevron-up fa-rotate-by"
              style={{ "--fa-rotate-angle": "-270deg" }}
            ></i>
          </Link>

          <h2 className={classes.typing}>With <span>CoffeeCO</span>
          
          </h2>
        </div>
      </div>
      <div className={classes.line}></div>
    </>
  );
}
