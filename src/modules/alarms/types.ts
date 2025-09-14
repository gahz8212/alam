import { ActionType } from "typesafe-actions";
import { AxiosError } from "axios";
import * as actions from "./actions";
export type InfoAction = ActionType<typeof actions>;
export type InfoState = {
  alarm: {
    loading: boolean;
    error: AxiosError | null;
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
    selected_do:
      | {
          pm10Value?: string | null;
          pm10Grade?: string | null;
          sidoName?: string | null;
          dataTime?: string | null;
          stationName?: string | null;
          favorite?: boolean | null;
        }[]
      | null;
  };
  favorite_info:
    | {
        pm10Value?: string | null;
        pm10Grade?: string | null;
        sidoName?: string | null;
        dataTime?: string | null;
        stationName?: string | null;
        favorite?: boolean | null;
      }[];
};
