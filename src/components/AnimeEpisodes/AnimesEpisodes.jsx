import { Box, Card, Image, Text } from "@chakra-ui/react";

// Each episode links to the official streaming platform (e.g. Crunchyroll).
function AnimeEpisodes({ title, img, url, site }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" title={`Watch on ${site}`}>
      <Card
        bg="transparent"
        display="grid"
        justifyItems="center"
        maxW="220px"
        _hover={{ opacity: 0.8 }}
        transition="0.3s"
      >
        <Image
          width="200px"
          height="112px"
          objectFit="cover"
          borderRadius="16px"
          src={img}
          alt={title}
        />
        <Box padding="1.5">
          <Text fontSize="sm" noOfLines={2}>
            {title}
          </Text>
          <Text fontSize="xs" color="gray.400">
            {site}
          </Text>
        </Box>
      </Card>
    </a>
  );
}

export default AnimeEpisodes;
