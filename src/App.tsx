

import { CatalogPage } from "./pages/CatalogPage/CatalogPage";
import { Header } from "./components/layout/Header/Header";
import EmblaCarousel from "./components/BannerSlider/BannerSlider";

function App() {
  return (

    <div className="p-5">
      <Header />
      <EmblaCarousel slides={[
        { id: 1, image: '/banner1.webp' },
        { id: 2, image: '/banner2.webp' }
      ]} />
      <CatalogPage />
      {/* Роутинг */}
      {/* Футер */}
    </div>
  );
}

export default App;
