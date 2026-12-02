import { Box, Center, Heading, Text, Wrap } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AnimeCard from "../../components/AnimeCard/AnimeCard";
import Footer from "../../components/Footer/Footer";
import Header from "../../components/Header/Header";
import Loader from "../../components/Loader/Loader";
import { animeApi } from "../../services/AnimeApi";

function Search() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const { animeTitle } = useParams();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    animeApi
      .searchAnime(animeTitle)
      .then((res) => !cancelled && setResults(res))
      .catch((error) => {
        console.error("Search failed:", error);
        if (!cancelled) setResults([]);
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [animeTitle]);

  return (
    <>
      <Header />

      <Box paddingTop="10" paddingBottom="10">
        <Center maxWidth="1400" margin="auto" padding={5}>
          <Heading size="md">Results for "{animeTitle}"</Heading>
        </Center>

        <Wrap justify="center" maxWidth={1400} margin="auto">
          {loading ? (
            <Center>
              <Loader />
            </Center>
          ) : results.length === 0 ? (
            <Center padding={10}>
              <Text>No anime found.</Text>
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
