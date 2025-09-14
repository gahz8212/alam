import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../modules";
import { alarms, addFav, delFav, selDo, initialState } from "../modules/alarms";
import SelectOption from "../components/SelectOption";
import "./infoContainer.css";
const InfoContainer = () => {
  const dispatch = useDispatch();
  const { info, loading, favorite_info, sidoName } = useSelector(
    (state: RootState) => ({
      info: state.alarms.alarm.info,
      loading: state.alarms.alarm.loading,
      favorite_info: state.alarms.favorite_info,
      sidoName: state.alarms.alarm.selected_do,
    })
  );
  const [Selected_SI, setSelected_SI] = useState("서울");
  const [Selected_DO, setSelected_DO] = useState("");

  useEffect(() => {
    dispatch(alarms.request("&sidoName=서울"));
  }, [dispatch]);

  if (loading) {
    return (
      <div className="spin">
        <div className="fas fa-spinner fa-10x fa-spin"></div>
      </div>
    );
  }
  if (!info) return null;

  const handleSelect_SI = (e: any) => {
    dispatch(initialState());
    dispatch(alarms.request(`&sidoName=${e.target.value}`));
    setSelected_SI(e.target.value);
    setSelected_DO("전체보기");
  };

  const handleSelect_DO = (e: any) => {
    const nextData = info.filter(
      (condition) => condition.stationName === e.target.value
    );
    // console.log(nextData);
    dispatch(selDo(nextData));
    setSelected_DO(e.target.value);
  };

  const createFavorite = (gu: {}) => {
    const favorite_info = info.filter(
      (condition) => condition.stationName === gu
    );
    const nextInfo = favorite_info.map((info) => ({ ...info, favorite: true }));

    dispatch(addFav(nextInfo));
  };

  const removeFavorite = (gu: string) => {
    console.log(gu);
    dispatch(delFav(gu));
  };
  return (
    <SelectOption
      info={info}
      favorite_info={favorite_info}
      createFavorite={createFavorite}
      removeFavorite={removeFavorite}
      handleSelect_SI={handleSelect_SI}
      handleSelect_DO={handleSelect_DO}
      Selected_SI={Selected_SI}
      Selected_DO={Selected_DO}
      sidoName={sidoName}
    ></SelectOption>
  );
};

export default InfoContainer;
