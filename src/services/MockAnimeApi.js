import { AnimeApi } from "./AnimeApi";

export class MockAnimeApi extends AnimeApi {
  getTopAiring(page = 1) {
    return [
      { animeId: `anime-${page}-1`, animeTitle: "Yano-kun no Futsuu no Hibi", animeImg: "https://goyabu.to/wp-content/uploads/2025/09/Yano-kun-no-Futsuu-no-Hibi-Todos-os-Episodios-Online-Goyabu.webp" },
      { animeId: `anime-${page}-2`, animeTitle: "Kakuriyo no Yadomeshi 2", animeImg: "https://goyabu.to/wp-content/uploads/2025/10/Kakuriyo-no-Yadomeshi-2-Todos-os-Episodios-Online-Goyabu.webp" },
      { animeId: `anime-${page}-3`, animeTitle: "Mushoku no Eiyuu", animeImg: "https://goyabu.to/wp-content/uploads/2025/09/Mushoku-no-Eiyuu-Betsu-ni-Skill-Nanka-Iranakattan-da-ga-Todos-os-Episodios-Online-Goyabu.jpg" },
      { animeId: `anime-${page}-4`, animeTitle: "Grand Blue 2", animeImg: "https://goyabu.to/wp-content/uploads/2025/07/Grand-Blue-2-Todos-os-Episodios-Online-Goyabu.jpeg" },
      { animeId: `anime-${page}-5`, animeTitle: "Watashi ga Koibito ni Nareru Wake Nai", animeImg: "https://goyabu.to/wp-content/uploads/2025/07/Watashi-ga-Koibito-ni-Nareru-Wake-Nai-jan-Muri-Muri-Muri-ja-Nakatta-Todos-os-Episodios-Online-Goyabu.webp" },
      { animeId: `anime-${page}-6`, animeTitle: "Gachiakuta", animeImg: "https://goyabu.to/wp-content/uploads/2025/07/Gachiakuta-Todos-os-Episodios-Online-Goyabu.webp" },
      { animeId: `anime-${page}-7`, animeTitle: "Ruri no Houseki", animeImg: "https://goyabu.to/wp-content/uploads/2025/07/Ruri-no-Houseki-Todos-os-Episodios-Online-Goyabu.webp" },
      { animeId: `anime-${page}-8`, animeTitle: "Seishun Buta Yarou wa Santa Claus no Yume wo Minai", animeImg: "https://goyabu.to/wp-content/uploads/2025/07/Seishun-Buta-Yarou-wa-Santa-Claus-no-Yume-wo-Minai-Todos-os-Episodios-Online-Goyabu.webp" },
      { animeId: `anime-${page}-9`, animeTitle: "Mushoku no Eiyuu 2", animeImg: "https://goyabu.to/wp-content/uploads/2025/09/Mushoku-no-Eiyuu-Betsu-ni-Skill-Nanka-Iranakattan-da-ga-Todos-os-Episodios-Online-Goyabu.jpg" }
    ];
  }

  getPopular(page = 1) {
    return [
      { animeId: `popular-${page}-1`, animeTitle: "Yano-kun no Futsuu no Hibi", animeImg: "https://goyabu.to/wp-content/uploads/2025/09/Yano-kun-no-Futsuu-no-Hibi-Todos-os-Episodios-Online-Goyabu.webp" },
      { animeId: `popular-${page}-2`, animeTitle: "Kakuriyo no Yadomeshi 2", animeImg: "https://goyabu.to/wp-content/uploads/2025/10/Kakuriyo-no-Yadomeshi-2-Todos-os-Episodios-Online-Goyabu.webp" },
      { animeId: `popular-${page}-3`, animeTitle: "Mushoku no Eiyuu", animeImg: "https://goyabu.to/wp-content/uploads/2025/09/Mushoku-no-Eiyuu-Betsu-ni-Skill-Nanka-Iranakattan-da-ga-Todos-os-Episodios-Online-Goyabu.jpg" }
    ];
  }

  getAnimeDetails(id) {
    const animeData = {
      "naruto-1": {
        animeTitle: "Yano-kun no Futsuu no Hibi",
        animeImg: "https://goyabu.to/wp-content/uploads/2025/09/Yano-kun-no-Futsuu-no-Hibi-Todos-os-Episodios-Online-Goyabu.webp",
        synopsis: "Slice of life sobre o dia a dia de Yano-kun.",
        genres: ["Slice of Life", "Comedy"],
        status: "Ongoing",
        episodesList: [
          { episodeId: "ep1", episodeNum: "1" },
          { episodeId: "ep2", episodeNum: "2" },
        ],
      },
      "onepiece-2": {
        animeTitle: "Kakuriyo no Yadomeshi 2",
        animeImg: "https://goyabu.to/wp-content/uploads/2025/10/Kakuriyo-no-Yadomeshi-2-Todos-os-Episodios-Online-Goyabu.webp",
        synopsis: "Aventure-se em um mundo espiritual com Aoi.",
        genres: ["Fantasy", "Adventure"],
        status: "Ongoing",
        episodesList: [
          { episodeId: "ep1", episodeNum: "1" },
          { episodeId: "ep2", episodeNum: "2" },
        ],
      },
      "bleach-3": {
        animeTitle: "Mushoku no Eiyuu",
        animeImg: "https://goyabu.to/wp-content/uploads/2025/09/Mushoku-no-Eiyuu-Betsu-ni-Skill-Nanka-Iranakattan-da-ga-Todos-os-Episodios-Online-Goyabu.jpg",
        synopsis: "A história de um herói que não precisava de habilidades especiais.",
        genres: ["Action", "Adventure"],
        status: "Ongoing",
        episodesList: [
          { episodeId: "ep1", episodeNum: "1" },
          { episodeId: "ep2", episodeNum: "2" },
        ],
      },
    };

    return animeData[id] || {
      animeTitle: "Fake Anime " + id,
      animeImg: "https://goyabu.to/wp-content/uploads/2025/09/Yano-kun-no-Futsuu-no-Hibi-Todos-os-Episodios-Online-Goyabu.webp",
      synopsis: "This is a fake anime used for testing.",
      genres: ["Action", "Adventure"],
      status: "Ongoing",
      episodesList: [
        { episodeId: "ep1", episodeNum: "1" },
        { episodeId: "ep2", episodeNum: "2" },
      ],
    };

  return animeData[id] || {
    title: "Fake Anime " + id,
    cover: "https://goyabu.to/wp-content/uploads/2025/09/Yano-kun-no-Futsuu-no-Hibi-Todos-os-Episodios-Online-Goyabu.webp",
    synopsis: "This is a fake anime used for testing.",
    genres: ["Action", "Adventure"],
    score: "9.0",
    episodes: [
      { id: "ep1", title: "Episode 1", url: "#" },
      { id: "ep2", title: "Episode 2", url: "#" },
    ]
  };
}

  searchAnime(query) {
    return [
      { animeId: `search-1`, animeTitle: `Result 1 for ${query}`, animeImg: "https://goyabu.to/wp-content/uploads/2025/07/Grand-Blue-2-Todos-os-Episodios-Online-Goyabu.jpeg" },
      { animeId: `search-2`, animeTitle: `Result 2 for ${query}`, animeImg: "https://goyabu.to/wp-content/uploads/2025/07/Watashi-ga-Koibito-ni-Nareru-Wake-Nai-jan-Muri-Muri-Muri-ja-Nakatta-Todos-os-Episodios-Online-Goyabu.webp" }
    ];
  }


}

