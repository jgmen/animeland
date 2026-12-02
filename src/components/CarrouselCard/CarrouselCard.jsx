import { Box, Center, Heading, Wrap } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import AnimeCard from "../AnimeCard/AnimeCard";
import Loader from "../Loader/Loader";
import { animeApi } from "../../services/AnimeApi";

function CarrouselCard() {
  const [topAnime, setTopAnime] = useState([]);

  useEffect(() => {
    animeApi
      .getPopular(1, 14)
      .then(setTopAnime)
      .catch((error) => console.error("Failed to load popular anime:", error));
  }, []);

  return (
    <Box paddingTop="10" paddingBottom="10">
      <Center maxWidth="1400" margin="auto" padding={5}>
        <Heading size="md">Popular Anime</Heading>
      </Center>

      <Wrap justify="center" maxWidth={1400} margin="auto">
        {topAnime.length === 0 ? (
          <Loader />
        ) : (
          topAnime.map((iten) => (
            <AnimeCard
              key={iten.animeId}
              title={String(iten.animeTitle).slice(0, 20)}
              image={iten.animeImg}
              animeId={iten.animeId}
            />
          ))
        )}
      </Wrap>
    </Box>
  );
}

export default CarrouselCard;
