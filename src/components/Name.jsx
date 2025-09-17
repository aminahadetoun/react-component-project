import product from "../product";

function Name() {
  return (
    <div>
      <h1 className="font-bold p-3 italic text-2xl">{product.name}</h1>
    </div>
  );
}

export default Name;
