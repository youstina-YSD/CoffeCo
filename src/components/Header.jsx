import React from 'react'
import { Link } from 'react-router-dom' 
import classes from './Header.module.css'
export default function Header() {
  return (
    <>

        <header>
          <h2>CoffeCO</h2>
            <nav>
                <ul>
                    <li><Link>Home</Link></li>
                    <li><a href="#contact">Contact us</a></li>
                    <li className={classes.login}><Link to="login">Login</Link></li>
                </ul>
            </nav>
        </header>
    </>
  )
}
