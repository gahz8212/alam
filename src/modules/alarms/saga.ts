import { put, call, takeLatest } from "redux-saga/effects";
import * as actions from "./actions";
import * as infoAPI from "../../api/info";
function* infoSaga(action: ReturnType<typeof actions.alarms.request>) {
  try {
    const response: {
      data: { response: { body: { items: [] } } };
    } = yield call(infoAPI.getInfo, action.payload);
    // console.log(response.data);
    yield put(actions.alarms.success(response.data.response.body.items));
    // console.log(response.data.response.body.items);
  } catch (e: any) {
    console.log(e);
    yield put(actions.alarms.failure(e));
  }
}
export function* alarmSaga() {
  yield takeLatest(actions.GET_INFO, infoSaga);
}
// try {
//   const response: {
//     data: { response: { body: { items: [] } } };
//   } = yield call(infoAPI.getInfo);
//   yield put(actions.alarms.success(response.data.response.body.items));
//   console.log(response.data.response.body.items);
