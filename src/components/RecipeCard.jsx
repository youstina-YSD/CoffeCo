import React from "react";
import classes from "./RecipeCard.module.css";

export default function RecipeCard({ recipe }) {
  return (
    <div className={classes.recipecard}>
      <img src={recipe.image} alt={recipe.name} className={classes.image} />
      <h2>{recipe.title}</h2>
      <p>{recipe.cuisine}</p>
      <p className={classes.price}> {recipe.price} $ </p>
      <p className={classes.description}> {recipe.description} </p>
      <div className={classes.Button}><button>Buy</button></div>
      
    </div>
  );
}
