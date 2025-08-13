import "./styles.css";
import Header from "../../components/Header";
import * as productService from '../../services/product-service';
import Card from "../../components/Card";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id="id-section" className="container">
        {
          productService.findAll().map(
            (product) => <Card key={product.id} product={product} />
          )
        }
        </section>
      </main>
    </>
  );
}
