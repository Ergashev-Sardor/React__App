import React from "react";
import ContentLoader from "react-content-loader";

const Skeleton = () => (
  <ContentLoader
    speed={2}
    width={270}
    height={600}
    viewBox="0 0 300 500"
    backgroundColor="#f3f3f3"
    foregroundColor="#ecebeb"
  >
    {/* Картинка */}
    <rect x="0" y="0" rx="10" ry="10" width="300" height="370" />

    {/* Название */}
    <rect x="16" y="390" rx="5" ry="5" width="220" height="20" />

    {/* Цена */}
    <rect x="20" y="420" rx="8" ry="8" width="80" height="30" />

    {/* Кнопка */}
    <rect x="130" y="420" rx="8" ry="8" width="100" height="30" />
  </ContentLoader>
);

export default Skeleton;
