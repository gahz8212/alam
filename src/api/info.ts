import client from "./client";
const getParameters = {
  serviceKey:
    "KlCLLluZzwOLE1ZA729SsI0d7kDsed7Mzhi7M%2FcHoizkCX1RJgD4X8uOboxBJQpWu119Y7mSTOKAWrmF1VATMQ%3D%3D",
  // "c2ca734d4287b322ad5dc378d514a451d79b33692adb188a1677d70cd4a9e40a"
  returnType: "json",
  numOfRows: "100",
  pageNo: "1",
  ver: "1.0",
};

export const getInfo = (si: string) => {
  console.log(si);
  return client.get(
    `http://apis.data.go.kr/B552584/ArpltnInforInqireSvc/getCtprvnRltmMesureDnsty?serviceKey=${getParameters["serviceKey"]}&returnType=${getParameters["returnType"]}&numOfRows=${getParameters["numOfRows"]}&pageNo=${getParameters["pageNo"]}&ver=${getParameters["ver"]}&${si}`
  );
};
