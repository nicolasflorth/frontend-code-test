import Head from "next/head";
import Image from "next/image";
import { useState, Fragment } from "react";
import { GetStaticProps } from "next";
import type { Product, ProductProps } from "../types/product";
import styles from "../styles/Product.module.scss";

export const getStaticProps: GetStaticProps = async () => {
  // Fetch product data from the GraphQL API
  const res = await fetch("http://localhost:3001/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
        {
          allProducts {
            id
            name
            power
            description
            price
            quantity
            brand
            weight
            height
            width
            length
            model_code
            colour
            img_url
          }
        }
      `,
    }),
  });

  const json = await res.json();
  const product = json.data.allProducts[0]; // Use the first product

  // Handle case where no product is found
  if (!product) {
    return { notFound: true }; // Next.js will show a 404
  }

  // Adapt values for the UI
  return {
    props: {
      product: {
        id: product.id,
        name: product.name,
        subtitle: `${product.power} // Packet of ${product.quantity}`,
        price: `£${(product.price / 100).toFixed(2)}`, // 1299 -> £12.99
        description: product.description,
        image: product.img_url,
        specs: {
          Brand: product.brand,
          "Item weight (g)": String(product.weight),
          "Dimensions (cm)": `${product.height} x ${product.width} x ${product.length}`,
          "Item Model number": product.model_code,
          Colour: product.colour,
        },
      },
    },
  };
};

export default function Product({ product }: ProductProps) {
  const [qty, setQty] = useState(1);
  const [basket, setBasket] = useState(0);
  const [showBasket, setShowBasket] = useState(false);

  const handleAddToCart = () => {
    setBasket(qty);
    setShowBasket(true);
    setTimeout(() => setShowBasket(false), 3000);
  };

  return (
    <>
      <Head>
        <title>{product.name} | Octopus Energy</title>
        <meta name="description" content={product.description} />
      </Head>

      <div className={styles.container}>

        {/* Product Card */}
        <div className={styles.card}>
          <Image
            src={product.image}
            alt={product.name}
            width={300}
            height={300}
          />

          <h1 className={styles.title}>{product.name}</h1>
          <h2 className={styles.subtitle}>{product.subtitle}</h2>

          <div className={styles.priceQuantity}>
            <p className={styles.price}>{product.price}</p>

            {/* Quantity Selector */}
            <div className={styles.quantity}>
              <span className={styles.qty}>Qty</span>
              <button
                onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                disabled={qty === 1}
                title="Decrease quantity">-</button>
              <span title="Current quantity">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                title="Increase quantity">+</button>
            </div>
          </div>
          <button className={styles.addToCart} onClick={handleAddToCart}>Add to cart</button>
        </div>

        {/* Description */}
        <section className={styles.section + " " + styles.secondBgColor}>
          <h3>Description</h3>
          <p>{product.description}</p>
        </section>

        {/* Specifications */}
        <section className={styles.section}>
          <h3>Specifications</h3>
          <div className={styles.table}>
            {Object.entries(product.specs).map(([key, value]) => (
              <Fragment key={key}>
                <span>{key}</span>
                <span>{value}</span>
              </Fragment>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}