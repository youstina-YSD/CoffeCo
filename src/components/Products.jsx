import React, { useEffect, useState } from 'react'
import RecipeCard from './RecipeCard'
import classes from './Products.module.css'
export default function Products() {

    const [recipesss,setRecipesss]= useState([])
    async function getrecipes(){
        let res =await fetch('/products.json')
        let data =await res.json()
        console.log(data)
        setRecipesss(data)
    }

    useEffect(()=>{
        getrecipes()
    },[])
  return (
    <>
    <div className={classes.underheader}></div>
    <div className={classes.products}>
        {
            recipesss.map((ele,i)=>{
             return   <RecipeCard key={i} recipe={ele}/>
            })
        }
    </div>
    </>
  )
}
