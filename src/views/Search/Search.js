import { Box, Center, Heading, Wrap } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AnimeCard from "../../components/AnimeCard/AnimeCard";
import Footer from "../../components/Footer/Footer";
import Header from "../../components/Header/Header";
import Loader from "../../components/Loader/Loader";
import { MockAnimeApi } from "../../services/MockAnimeApi";

const api = new MockAnimeApi();

function Search() {
  const [results, setResults] = useState([]);
  const { animeTitle } = useParams();

  async function getResults() {
    try {
      const res = api.searchAnime(animeTitle);
      setResults(res);
    } catch (error) {
      console.log("Something went wrong!");
    }
  }

  useEffect(() => {
    getResults();
  }, [animeTitle]);

  return (
    <>
      <Header />

      <Box paddingTop="10" paddingBottom="10">
        <Center maxWidth="1400" margin="auto" padding={5}>
          <Heading size="md">Results for "{animeTitle}"</Heading>
        </Center>

        <Wrap justify="center" maxWidth={1400} margin="auto">
          {results.length === 0 ? (
            <Center>
              <Loader />
            </Center>
          ) : (
            results.map((iten) => (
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

      <Footer />
    </>
  );
}

export default Search;
