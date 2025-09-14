import { createAsyncAction, createAction } from "typesafe-actions";
import { AxiosError } from "axios";
export const GET_INFO = "alarm/GET_INFO";
export const GET_INFO_SUCCESS = "alarm/GET_INFO_SUCCESS";
export const GET_INFO_FAILURE = "alarm/GET_INFO_FAILURE";
export const ADD_FAVO = "alarm/ADD_FAVO";
export const DEL_FAVO = "alarm/DEL_FAVO";
export const SEL_DO = "alarm/SEL_DO";
export const INITIALSTATE = "alarm/INITIALSTATE";
export const alarms = createAsyncAction(
  GET_INFO,
  GET_INFO_SUCCESS,
  GET_INFO_FAILURE
)<string, [], AxiosError>();
export const initialState = createAction(INITIALSTATE, () => {})();
export const addFav = createAction(ADD_FAVO, (gu: {}) => gu)();
export const delFav = createAction(DEL_FAVO, (gu: string) => gu)();
export const selDo = createAction(
  SEL_DO,
  (
    gu:
      | {
          pm10Value?: string | null;
          pm10Grade?: string | null;
          sidoName?: string | null;
          dataTime?: string | null;
          stationName?: string | null;
          favorite?: boolean | null;
        }[]
      | null
  ) => gu
)();
