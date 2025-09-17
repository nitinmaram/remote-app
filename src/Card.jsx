import React from "react";
import styles from "./Card.module.css";
console.log("Card styles:", styles);
const Card = () => {
  
  return (
    <div className={styles.card}>
      <h3>From Remote</h3>
      <p>This Card is coming from the remote app!</p>
    </div>
  );
};

export default Card;
