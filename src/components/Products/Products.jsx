import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../store/productsSlice";
import ProductCard from "../Product-Card/ProductCard"; // ⬅️ импорт карточки
import s from "./Products.module.scss";
import Skeleton from "../Skeleton/Skeleton";


const Products = () => {
  const dispatch = useDispatch();
  const { items = [], status } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (status === "loading") {
  return (
    <div className={s.products}>
      {[...new Array(8)].map((_, i) => (
        <Skeleton key={i} />
      ))}
    </div>
  );
}


  if (status === "failed") {
    return <h2 className={s.error}>Ошибка загрузки данных ☹️</h2>;
  }

  return (
    <div className={s.products}>
      {items.length > 0 ? (
        items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      ) : (
        <p className={s.empty}>Нет товаров ☹️</p>
      )}
    </div>
  );
};

export default Products;
