import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";
import { Card } from "antd";

function App() {
  let myName = "";
  let image =
    "https://www.shutterstock.com/image-vector/rubber-stamp-word-correct-inside-260nw-238352023.jpg";

  return (
    <section className="flex justify-center items-center flex-col">
      <Card>
        <Name />
        <Price />
        <Description />
        <Image />
      </Card>

      {myName ? (
        <img src={image} alt="" />
      ) : (
        <h1 className="font-bold mt-4 italic">Hello, there!.</h1>
      )}
    </section>
  );
}

export default App;
