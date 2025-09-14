import React from "react";
import "./Card.css";

type Props = {
  sido?: string | null;
  station?: string | null;
  grade?: string | null;
  value?: string | null;
  favorite?: boolean | null;
  datatime?: string | null;
  createFavorite: (gu: string) => void;
  removeFavorite: (gu: string) => void;
  removeCard: (gu: string) => void;
};
const Card: React.FC<Props> = ({
  sido,
  station,
  grade,
  value,
  favorite,
  datatime,
  createFavorite,
  removeFavorite,
  removeCard,
}) => {
  const onClick = (e: any) => {
    console.log(favorite);
    if (e.target.parentNode.classList.contains("check")) {
      e.target.parentNode.classList.remove("check");
      removeFavorite(e.target.parentNode.parentNode.children[1].textContent);
      removeCard(e.target.parentNode.parentNode.children[1].textContent);
    } else {
      e.target.parentNode.classList.add("check");

      createFavorite(e.target.parentNode.parentNode.children[1].textContent);
    }
  };
  return (
    <div className="container">
      <div className={"card grade" + grade}>
        <div className={"si " + sido}>{sido}</div>
        <div className={"gu "}>{station}</div>
        <div className="value">미세먼지 수치 : {value}</div>
        <div className="time">({datatime} 기준)</div>

        <div className={favorite ? "star check" : "star"} onClick={onClick}>
          <div className="material-symbols-outlined">star</div>
        </div>
      </div>
    </div>
  );
};

export default Card;
