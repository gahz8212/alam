import { createReducer } from "typesafe-actions";
import { InfoAction, InfoState } from "./types";
import {
  GET_INFO,
  GET_INFO_SUCCESS,
  GET_INFO_FAILURE,
  ADD_FAVO,
  DEL_FAVO,
  SEL_DO,
  INITIALSTATE,
} from "./actions";
const initialState: InfoState = {
  alarm: {
    loading: false,
    error: null,
    info: null,
    selected_do: null,
  },
  favorite_info: [],
};
const alarms = createReducer<InfoState, InfoAction>(initialState, {
  [INITIALSTATE]: (state) => ({
    ...state,
    alarm: initialState.alarm,
  }),
  [GET_INFO]: (state) => ({
    ...state,
    alarm: { ...state.alarm, loading: true },
  }),
  [GET_INFO_SUCCESS]: (state, { payload: info }) => ({
    ...state,
    alarm: { ...state.alarm, loading: false, error: null, info },
  }),
  [GET_INFO_FAILURE]: (state, { payload: error }) => ({
    ...state,
    alarm: { ...state.alarm, loading: false, info: null, error },
  }),
  [ADD_FAVO]: (state, { payload: gu }) => ({
    ...state,
    favorite_info: [...state.favorite_info.concat(gu)],
  }),
  [DEL_FAVO]: (state, { payload: gu }) => ({
    ...state,
    favorite_info: [
      ...state.favorite_info.filter(
        (condition) => condition.stationName !== gu
      ),
    ],
  }),
  [SEL_DO]: (state, { payload: gu }) => ({
    ...state,
    alarm: { ...state.alarm, selected_do: gu },
  }),
});
export default alarms;
