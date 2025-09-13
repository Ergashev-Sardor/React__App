import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSort } from "../../store/productsSlice";
import s from "./Header.module.scss";

const Header = ({ onCartOpen }) => {
  const dispatch = useDispatch();

  // ✅ сразу читаем из localStorage при инициализации
  const [selectedSort, setSelectedSort] = useState(() => localStorage.getItem("sort") || "");
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "ru");

  const cartItems = useSelector((state) => state.cart.items);

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSelectedSort(value);
    localStorage.setItem("sort", value); // ✅ сохраняем выбор
    dispatch(setSort(value));
  };

  // ✅ проверяем скролл сразу при монтировании
  useEffect(() => {
    setIsScrolled(window.scrollY > 0);
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ применяем тему к body
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const toggleLang = () => {
    const newLang = lang === "ru" ? "en" : "ru";
    setLang(newLang);
    localStorage.setItem("lang", newLang);
  };

  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className={`${s.header} ${isScrolled ? s.scrolled : ""}`}>
      {/* Левая часть: заголовок + сортировка */}
      <div className={s.left}>
        <h1 className={s.header__title}>
          {lang === "ru" ? "Интернет Магазин" : "Online Store"}
        </h1>

        <select
          className={s.controls__option}
          value={selectedSort}
          onChange={handleSortChange}
        >
          <option value="">{lang === "ru" ? "Без сортировки" : "No sort"}</option>
          <option value="title">{lang === "ru" ? "По названию" : "By Title"}</option>
          <option value="price">{lang === "ru" ? "По цене" : "By Price"}</option>
          <option value="stock">{lang === "ru" ? "По количеству" : "By Stock"}</option>
        </select>

        <button className={s.controls__cart} onClick={onCartOpen}>
          🛒 {totalCount}
        </button>
      </div>

      {/* Правая часть: кнопки */}
      <div className={s.controls}>
        <button className={s.controls__theme} onClick={toggleTheme}>
          {theme === "light" ? "☀️" : "🌙"}
        </button>

        <button className={s.controls__lang} onClick={toggleLang}>
          {lang === "ru" ? "EN" : "RU"}
        </button>
      </div>
    </header>
  );
};

export default Header;
