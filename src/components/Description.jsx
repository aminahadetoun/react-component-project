import product from "../product";

function Description() {
  return (
    <div>
      <h1 className="font-bold p-3 italic mb-2 text-2xl">
        {product.description}
      </h1>
    </div>
  );
}

export default Description;
