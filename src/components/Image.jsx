import product from "../product";

function Image() {
  return (
    <div>
      <img className="p-2" src={product.image} alt="" />
    </div>
  );
}

export default Image;
