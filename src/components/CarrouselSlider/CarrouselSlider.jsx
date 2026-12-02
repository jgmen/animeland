import { useState, useEffect } from "react";
import SlickSlider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Box } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { animeApi } from "../../services/AnimeApi";

// react-slick is CommonJS; in Vite production builds the default import
// arrives wrapped as { default: Slider }.
const Slider = SlickSlider.default ?? SlickSlider;

const SliderConfig = {
  dots: false,
  arrows: false,
  infinite: true,
  slidesToShow: 10,
  slidesToScroll: 10,
  autoplay: true,
  speed: 8000,
  autoplaySpeed: 20,
  cssEase: "linear",
};

function CarrouselSlider() {
  const [topAiring, setTopAiring] = useState([]);

  useEffect(() => {
    animeApi
      .getTopAiring(1, 20)
      .then(setTopAiring)
      .catch((error) => console.error("Failed to load top airing anime:", error));
  }, []);

  return (
    <Box>
      <Slider {...SliderConfig}>
        {topAiring.map((iten) => (
          <Link key={iten.animeId} to={`/animes/${iten.animeId}`}>
            <img alt={iten.animeTitle} src={iten.animeImg} />
          </Link>
        ))}
      </Slider>
    </Box>
  );
}

export default CarrouselSlider;
