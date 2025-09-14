import React, { useState, useEffect } from "react";
import "./SelectOption.css";
import Info from "../components/Info";
type Props = {
  createFavorite: (gu: string) => void;
  removeFavorite: (gu: string) => void;
  handleSelect_SI: (e: any) => void;
  handleSelect_DO: (e: any) => void;
  Selected_SI: string;
  Selected_DO: string;
  sidoName:
    | {
        pm10Value?: string | null;
        pm10Grade?: string | null;
        sidoName?: string | null;
        dataTime?: string | null;
        stationName?: string | null;
        favorite?: boolean | null;
      }[]
    | null;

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
  favorite_info: {
    pm10Value?: string | null;
    pm10Grade?: string | null;
    sidoName?: string | null;
    dataTime?: string | null;
    stationName?: string | null;
    favorite?: boolean | null;
  }[];
};
const SelectOption: React.FC<Props> = ({
  info,
  favorite_info,
  createFavorite,
  removeFavorite,
  handleSelect_SI,
  handleSelect_DO,
  Selected_SI,
  Selected_DO,
  sidoName,
}) => {
  const selectList_SI = ["서울", "인천", "대구", "부산"];
  const selectList_DO: {
    [index: string]: string[];
  } = {
    서울: [
      "전체보기",
      "중구",
      "한강대로",
      "종로구",
      "청계천로",
      "종로",
      "용산구",
      "광진구",
      "성동구",
      "강변북로",
      "중랑구",
      "동대문구",
      "홍릉로",
      "성북구",
      "정릉로",
      "도봉구",
      "은평구",
      "서대문구",
      "마포구",
      "신촌로",
      "강서구",
      "공항대로",
      "구로구",
      "영등포구",
      "영등포로",
      "동작구",
      "동작대로 중앙차로",
      "관악구",
      "강남구",
      "서초구",
      "도산대로",
      "강남대로",
      "송파구",
      "강동구",
      "천호대로",
      "금천구",
      "시흥대로",
      "강북구",
      "양천구",
      "노원구",
      "화랑로",
    ],
    인천: [
      "전체보기",
      "신흥",
      "서해",
      "영종",
      "송림",
      "구월동",
      "숭의",
      "석바위",
      "부평역",
      "남동",
      "주안",
      "부평",
      "연희",
      "검단",
      "중봉",
      "계산",
      "효성",
      "고잔",
      "서창",
      "석남",
      "송해",
      "동춘",
      "운서",
      "송현",
      "논현",
      "청라",
      "송도",
      "아암",
      "원당",
      "길상",
      "삼산",
      "경인항",
      "인천항",
      "인천 서항",
      "인천 북항",
      "인천 남항",
      "석모리",
      "덕적도",
      "백령도",
      "영흥",
    ],
    대구: [
      "전체보기",
      "남산1동",
      "수창동",
      "지산동",
      "서호동",
      "이현동",
      "평리동",
      "대명동",
      "신암동",
      "태전동",
      "산격동",
      "만촌동",
      "호림동",
      "유가읍",
      "이곡동",
      "시지동",
      "진천동",
      "다사읍",
      "본동",
    ],
    부산: [
      "전체보기",
      "당리동",
      "부산항",
      "부산신항",
      "부산북항",
      "부산감만",
      "광복동",
      "초량동",
      "태종대",
      "청학동",
      "전포동",
      "온천동",
      "명장동",
      "대연동",
      "용호동",
      "학장동",
      "덕천동",
      "화명동",
      "삼락동",
      "청룡동",
      "좌동",
      "재송동",
      "장림동",
      "대저동",
      "녹산동",
      "명지동",
      "연산동",
      "기장읍",
      "용수리",
      "수정동",
      "부곡동",
      "회동동",
      "광안동",
      "대신동",
    ],
  };

  const [Selected_Info, setSelected_Info] = useState(info);
  const [page, setPage] = useState(1);
  useEffect(() => {
    if (sidoName) {
      setSelected_Info(sidoName);
    }
  }, [sidoName]);
  if (!info || !Selected_Info) return null;

  const onReset = () => {
    setSelected_Info(info);
    setPage(1);
  };

  const handleFavorite = () => {
    setSelected_Info(favorite_info);
    setPage(2);
  };

  const removeCard = (gu: string) => {
    if (page === 2) {
      setSelected_Info(
        Selected_Info.filter(
          (Selected_item) => Selected_item.stationName !== gu
        )
      );
    }
  };

  return (
    <div className="container">
      <div className="Select">
        <div className="dosi">
          <p>도시 선택</p>
          <div>
            <select onChange={handleSelect_SI} value={Selected_SI}>
              {selectList_SI.map((item) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="sido">
          <p>구 선택</p>
          <div>
            <select onChange={handleSelect_DO} value={Selected_DO}>
              {selectList_DO[Selected_SI].map((item) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="buttons">
          <div className="btn">
            <div className="material-symbols-outlined">location_on</div>
            <div>내지역보기</div>
          </div>
          <div onClick={onReset} className="btn">
            <div className="material-symbols-outlined">map</div>
            <div>전체시도보기</div>
          </div>
          <div onClick={handleFavorite} className="btn">
            <div className="material-symbols-outlined">star</div>
            <div>즐겨찾기</div>
          </div>
        </div>
      </div>
      <Info
        info={Selected_Info}
        createFavorite={createFavorite}
        removeFavorite={removeFavorite}
        removeCard={removeCard}
      ></Info>
    </div>
  );
};

export default SelectOption;
