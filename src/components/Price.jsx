import product from "../product";

function Price() {
  return (
    <div>
      <h1 className="font-bold p-3 italic  text-2xl">{product.price}</h1>
    </div>
  );
}

export default Price;
