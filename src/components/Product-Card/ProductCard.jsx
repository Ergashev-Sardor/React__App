import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/cartSlice";
import s from "./ProductCard.module.scss";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className={s.card}>
      <img src={product.thumbnail} alt={product.title} />
      <div className={s.info}>
        <h3>{product.title}</h3>
        <p className={s.price}>{product.price} $</p>
        <button onClick={handleAddToCart}>В корзину</button>
      </div>
    </div>
  );
};

export default ProductCard;
