import React from 'react'
import Header from '../components/Header'
import { Outlet } from 'react-router-dom'

export default function layout() {
  return (
    <>
    <Header/>
    <main style={{margintop:'80px'}}>
    <Outlet/>
    </main>
    
    </>
  )
}
