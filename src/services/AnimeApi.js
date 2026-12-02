import axios from "axios";

// AniList public GraphQL API — free, no API key, CORS enabled.
// Docs: https://docs.anilist.co
const ANILIST_URL = "https://graphql.anilist.co";

const LIST_FIELDS = `
  id
  title { romaji english }
  coverImage { large extraLarge }
`;

async function query(gql, variables = {}) {
  const { data } = await axios.post(
    ANILIST_URL,
    { query: gql, variables },
    { headers: { "Content-Type": "application/json", Accept: "application/json" } }
  );
  if (data.errors?.length) {
    throw new Error(data.errors.map((e) => e.message).join("; "));
  }
  return data.data;
}

// Normalizes an AniList media object to the shape the components use.
function toListItem(media) {
  return {
    animeId: media.id,
    animeTitle: media.title.english || media.title.romaji,
    animeImg: media.coverImage.extraLarge || media.coverImage.large,
  };
}

// AniList descriptions contain light HTML (<br>, <i>, <b>). Convert to plain text
// so it can be rendered safely without dangerouslySetInnerHTML.
function htmlToText(html = "") {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

async function getMediaPage(variables) {
  const data = await query(
    `query ($page: Int, $perPage: Int, $sort: [MediaSort], $status: MediaStatus, $search: String) {
      Page(page: $page, perPage: $perPage) {
        media(type: ANIME, isAdult: false, sort: $sort, status: $status, search: $search) {
          ${LIST_FIELDS}
        }
      }
    }`,
    variables
  );
  return data.Page.media.map(toListItem);
}

export class AnimeApi {
  getTopAiring(page = 1, perPage = 20) {
    return getMediaPage({ page, perPage, sort: ["TRENDING_DESC"], status: "RELEASING" });
  }

  getPopular(page = 1, perPage = 14) {
    return getMediaPage({ page, perPage, sort: ["POPULARITY_DESC"] });
  }

  searchAnime(search, page = 1, perPage = 30) {
    return getMediaPage({ page, perPage, search, sort: ["SEARCH_MATCH"] });
  }

  async getAnimeDetails(id) {
    const { Media: media } = await query(
      `query ($id: Int) {
        Media(id: $id, type: ANIME) {
          ${LIST_FIELDS}
          description(asHtml: false)
          genres
          status
          episodes
          streamingEpisodes { title thumbnail url site }
          externalLinks { site url type }
        }
      }`,
      { id: Number(id) }
    );

    return {
      ...toListItem(media),
      synopsis: htmlToText(media.description),
      genres: media.genres,
      status: media.status,
      totalEpisodes: media.episodes,
      // Official streaming platforms (Crunchyroll, Netflix, ...)
      watchLinks: media.externalLinks.filter((l) => l.type === "STREAMING"),
      // Episodes available on official platforms, with direct links
      episodesList: media.streamingEpisodes.map((ep, i) => ({
        episodeId: `${media.id}-${i + 1}`,
        episodeTitle: ep.title,
        episodeImg: ep.thumbnail,
        episodeUrl: ep.url,
        site: ep.site,
      })),
    };
  }
}

export const animeApi = new AnimeApi();
