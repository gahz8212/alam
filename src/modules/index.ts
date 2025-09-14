import { combineReducers } from "redux";
import { all } from "redux-saga/effects";
import alarms, { alarmSaga } from "./alarms";

const RootReducer = combineReducers({ alarms });
export default RootReducer;
export function* rootSaga() {
  yield all([alarmSaga()]);
}
export type RootState = ReturnType<typeof RootReducer>;
