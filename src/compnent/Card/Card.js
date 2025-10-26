import React from "react";
import styles from "./card.module.css"

const Card = ({ NameList , deletefun }) => {
  return (
    <div>
      {NameList.map(({ name, phone  }, indx) => (
        <div className={styles.card} key={indx}>
          <div>{name}</div>
          <div>{phone}</div>
          <div className={styles.deletebutton} onClick={(event)=> deletefun(event  , indx) }>X</div>

        </div>
      ))}
    </div>
  );
};

export default Card;
