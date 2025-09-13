import React, { useState } from "react";
import { useSelector } from "react-redux"; // добавляем
import Products from "./components/Products/Products";
import Header from "./components/Header/Header";
import CartModal from "./components/Cart-Modal/CartModal";

const App = () => {
  const [lang, setLang] = useState("ru");
  const [cartOpen, setCartOpen] = useState(false);

  // достаём корзину из redux
  const cartItems = useSelector((state) => state.cart.items);

  const handleChangeLang = () => {
    setLang((prev) => (prev === "ru" ? "en" : "ru"));
  };

  return (
    <div>
      <Header
        currentLang={lang}
        onChangeLang={handleChangeLang}
        onCartOpen={() => setCartOpen(true)}
      />
      <Products currentLang={lang} />

      <CartModal
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems} // ← вот сюда корзина из redux
      />
    </div>
  );
};

export default App;
