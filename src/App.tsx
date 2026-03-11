

import { CatalogPage } from "./pages/CatalogPage/CatalogPage";
import { Header } from "./components/layout/Header/Header";
import EmblaCarousel from "./components/BannerSlider/BannerSlider";

function App() {
  return (

    <div className="p-5">
      <Header />
      <EmblaCarousel slides={[
        { id: 1, image: '/src/assets/images/image1-banner.webp' },
        { id: 2, image: '/src/assets/images/image2-banner.webp' },
        { id: 3, image: '/src/assets/images/image3-banner.webp' }

      ]} />
      <CatalogPage />
      {/* Роутинг */}
      {/* Футер */}
    </div>
  );
}

export default App;
