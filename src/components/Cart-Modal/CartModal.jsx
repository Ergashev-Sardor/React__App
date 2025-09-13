import React from "react";
import { useDispatch } from "react-redux";
import { removeFromCart, decreaseQuantity, addToCart, clearCart } from "../../store/cartSlice";
import s from "./CartModal.module.scss";

const CartModal = ({ isOpen, onClose, items }) => {
  const dispatch = useDispatch();

  if (!isOpen) return null;

  return (
    <div className={s.overlay} onClick={onClose}>
      <div className={s.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={s.modal__title}>Корзина</h2>

        {items.length === 0 ? (
          <p className={s.empty} >Корзина пуста ❌</p>
        ) : (
          <ul className={s.list}>
            {items.map((item) => (
              <li key={item.id} className={s.item}>
                <span>{item.title}</span>
                <div className={s.controls}>
                  <div className={s.controls__container}>
                    <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch(addToCart(item))}>+</button>
                  </div>
                  <button onClick={() => dispatch(removeFromCart(item.id))}>Удалить</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className={s.container__button}>
            {items.length > 0 && (
              <button className={s.clear} onClick={() => dispatch(clearCart())}>
                Очистить корзину
              </button>
            )}
            <button className={s.close} onClick={onClose}>Закрыть</button>
        </div>
      </div>
    </div>
  );
};

export default CartModal;
