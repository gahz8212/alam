import React from "react";
import "./info.css";
import Card from "./Card";

type Props = {
  info:
    | {
        pm10Value?: string | null;
        pm10Grade?: string | null;
        sidoName?: string | null;
        dataTime?: string | null;
        stationName?: string | null;
        favorite?: boolean | null;
      }[]
    | null;

  createFavorite: (gu: string) => void;
  removeFavorite: (gu: string) => void;
  removeCard: (gu: string) => void;
};
const Info: React.FC<Props> = ({
  info,
  createFavorite,
  removeFavorite,
  removeCard,
}) => {
  return (
    <div className="container">
      <div className="spacer"></div>

      <ul className="inner">
        {info?.map((sido) => (
          <li key={sido.stationName} className="item">
            <Card
              sido={sido["sidoName"]}
              station={sido["stationName"]}
              grade={sido["pm10Grade"]}
              value={sido["pm10Value"]}
              favorite={sido["favorite"]}
              datatime={sido["dataTime"]}
              createFavorite={createFavorite}
              removeFavorite={removeFavorite}
              removeCard={removeCard}
            ></Card>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Info;
