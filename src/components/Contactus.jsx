import React from 'react'
import classes from './Contactus.module.css'
export default function Contactus() {
  return (
    <>
      <div className={classes.contact}>
        <h2>Contact us:</h2>
        <div className={classes.contactcontainer}>
            
        <form className="mx-auto mt-5" style={{ maxWidth: "800px" }}>
          <div className="form-group">
            <label htmlFor="exampleInputEmail1">Email address</label>
            <input 
              type="email" 
              className="form-control" 
              id="exampleInputEmail1" 
              aria-describedby="emailHelp" 
              placeholder="Enter email" 
            />
            <small id="emailHelp" className="form-text " style={{ color: "white" }}>
              We'll never share your email with anyone else.
            </small>
          </div>
        </form>
        <input type="text" className={classes.say} />
        </div>
        
      </div>
    </>
  )
}
