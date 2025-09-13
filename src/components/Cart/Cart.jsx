import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, clearCart } from "../store/cartSlice";
import s from "./Cart.module.scss";

const Cart = ({ currentLang, onClose }) => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  if (items.length === 0) {
    return (
      <div className={s.cart}>
        <button onClick={onClose}>✖</button>
        <h2>{currentLang === "ru" ? "Корзина пуста" : "Cart is empty"}</h2>
      </div>
    );
  }

  return (
    <div className={s.cart}>
      <button onClick={onClose}>✖</button>
      <h2>{currentLang === "ru" ? "Корзина" : "Cart"}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.title} — {item.price}$ × {item.quantity}
            <button onClick={() => dispatch(removeFromCart(item.id))}>
              {currentLang === "ru" ? "Удалить" : "Remove"}
            </button>
          </li>
        ))}
      </ul>
      <button onClick={() => dispatch(clearCart())}>
        {currentLang === "ru" ? "Очистить корзину" : "Clear cart"}
      </button>
    </div>
  );
};

export default Cart;
