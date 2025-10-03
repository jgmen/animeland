import { Box, Flex, Spacer } from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import AnimeInfoCard from "../../components/AnimeInfoCard/AnimeInfoCard";
import AnimeEpisodes from "../../components/AnimeEpisodes/AnimesEpisodes";
import { MockAnimeApi } from "../../services/MockAnimeApi";

const api = new MockAnimeApi();

function AnimeInfo() {
  const { animeId } = useParams();
  const [animeInfo, setAnimeInfo] = useState([]);

  async function getAnimeInfo() {
    try {
      // const res = await axios(
      //   `https://gogoanime.consumet.org/anime-details/${animeId}`
      // );

      const res = api.getAnimeDetails("naruto-1")
      
      setAnimeInfo(res);
    } catch (error) {
      console.log("Something went wrong!");
    }
  }

  useEffect(() => {
    getAnimeInfo();
  }, []);

  return (
    <>
      <Header />
      <AnimeInfoCard
        title={animeInfo.animeTitle}
        img={animeInfo.animeImg}
        synopsis={animeInfo.synopsis}
        genres={animeInfo.genres}
        status={animeInfo.status}
      />
      <Flex justifyContent="center" gap={10} wrap="wrap">
        {animeInfo.episodesList?.map((iten) => (
          <AnimeEpisodes
            episode={iten.episodeNum}
            episodeId={iten.episodeId}
            img={animeInfo.animeImg}
          />
        ))}
      </Flex>
      <Footer />
    </>
  );
}

export default AnimeInfo;
