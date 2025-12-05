function App() {
  let arr = [1, 2, 3, 4, 5];

  let image = "public/eagle.jpg";

  let student = {
    sName: "abid",
    rollNo: 252123,
    address: "khore sherabad",
  };

  let a = 2;
  let b = 3;
  let myName = "abid";
  function sum(x, y) {
    return x + y;
  }

  function operation(a, b, opr) {
    if (opr == "+") {
      return a + b;
    } else if (opr == "-") {
      return a - b;
    } else {
      return a * b;
    }
  }

  return (
    <div>
      <h1>{myName ? myName : "invalid username"}</h1>
      <h1>{a + b}</h1>
      <h1>{sum(8, 9)}</h1>
      <h1>{operation(5, 6, "+")}</h1>
      <h1>{arr[4]}</h1>
      <h1>{student.address}</h1>
      <img src={image} alt="" />
      <input type="text" value={myName} />
    </div>
  );
}
export default App;
