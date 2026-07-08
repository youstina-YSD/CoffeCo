import React from "react";
import classes from "./News.module.css";
export default function News() {
  return (
    <>
      <div className={classes.hiddentextContainer}>
        <div className={classes.hiddentext}>
          <img src="pexels-ekrulila-32416014.jpg" alt="man working" />
          <p>
            At our café, every cup of coffee is more than just a drink—it's a
            labor of love. We take pride in using only the highest quality
            beans, carefully selected to ensure rich aroma and exceptional
            flavor. Our skilled baristas craft each cup with passion and
            attention to detail, making sure every sip brings warmth and joy.
            Whether you prefer a bold espresso or a smooth latte, our coffee is
            made with love, just for you.
          </p>
        </div>
        <div className={classes.hiddentext}>
          <img src="public/pexels-ekrulila-32416018.jpg" alt="man working" />
          <p>
            Our café is not just about coffee; it's about experience. With a
            cozy and welcoming atmosphere, it's the perfect place to relax,
            catch up with friends, or focus on work. Our friendly staff is
            always ready to make you feel at home, providing attentive service
            that adds a personal touch to every visit.
          </p>
        </div>
        <div className={classes.hiddentext}>
          <img src="public/pexels-ekrulila-32416020.jpg" alt="man working" />
          <p>
            We offer a wide range of beverages and treats to satisfy every
            taste. From classic coffees and refreshing iced drinks to delicious
            pastries and desserts, there’s something for everyone. Each item is
            carefully prepared to delight your senses and make every visit a
            special one.
          </p>
        </div>
      </div>
    </>
  );
}
