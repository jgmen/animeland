import { Center, Flex, Heading, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Loader from "../../components/Loader/Loader";
import AnimeInfoCard from "../../components/AnimeInfoCard/AnimeInfoCard";
import AnimeEpisodes from "../../components/AnimeEpisodes/AnimesEpisodes";
import { animeApi } from "../../services/AnimeApi";

function AnimeInfo() {
  const { animeId } = useParams();
  const [animeInfo, setAnimeInfo] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    setAnimeInfo(null);
    setError(false);
    animeApi
      .getAnimeDetails(animeId)
      .then(setAnimeInfo)
      .catch((err) => {
        console.error("Failed to load anime details:", err);
        setError(true);
      });
  }, [animeId]);

  return (
    <>
      <Header />
      {error ? (
        <Center padding={10}>
          <Text>Could not load this anime. Please try again later.</Text>
        </Center>
      ) : !animeInfo ? (
        <Center>
          <Loader />
        </Center>
      ) : (
        <>
          <AnimeInfoCard
            title={animeInfo.animeTitle}
            img={animeInfo.animeImg}
            synopsis={animeInfo.synopsis}
            genres={animeInfo.genres}
            status={animeInfo.status}
            watchLinks={animeInfo.watchLinks}
          />
          {animeInfo.episodesList.length > 0 && (
            <>
              <Center padding={5}>
                <Heading size="md">Episodes</Heading>
              </Center>
              <Flex justifyContent="center" gap={10} wrap="wrap" maxWidth="1400px" margin="auto">
                {animeInfo.episodesList.map((ep) => (
                  <AnimeEpisodes
                    key={ep.episodeId}
                    title={ep.episodeTitle}
                    img={ep.episodeImg}
                    url={ep.episodeUrl}
                    site={ep.site}
                  />
                ))}
              </Flex>
            </>
          )}
        </>
      )}
      <Footer />
    </>
  );
}

export default AnimeInfo;
