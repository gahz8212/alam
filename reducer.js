const arr = { 서울: ["천호", "광진"], 인천: ["만수", "연수"] };
const a = "서울";
const b = "인천";
console.log(arr[b]);
// const list = { id: 1, name: ["lee"], age: 10, zender: "m" };

// const newList = { ...list, name: [...list.name.concat("jihoo")] };
// console.log(newList);
// const newList = list.concat({ id: 4, name: "park", age: 13, zender: "m" }, "a");
// console.log(newList);
// const man = list.filter((person) => person.zender === "m");
// // console.log(man);
// const woman = list.reduce((acc, person) => {
//   if (person.zender === "f") {
//     acc.push(person);
//   }
//   return acc;
// }, []);
// // console.log(woman);
// const view = list.map((person) =>
//   person.zender === "m"
//     ? { ...person, view: true }
//     : person.zender === "f"
//     ? { ...person, view: false }
//     : person
// );
// console.log(view);
