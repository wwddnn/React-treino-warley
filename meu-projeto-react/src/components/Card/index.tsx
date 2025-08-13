import type { ProductDTO } from "../../models/product";
import "./styles.css";

type Props = {
  product : ProductDTO;
}

export default function Card({ product }: Props) {
  return (
    <div className="container-card">
      <div className="image-card">
        <img src={product.imgUrl} alt={product.nome} />
      </div>
      <div className="text-card">
        <h4>Nome: {product.nome} </h4>
        <h4>Marca: {product.marca}</h4>
        <h4>Preço: {product.preco.toFixed(2)}</h4>
      </div>
    </div>
  );
}
