import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  Heading,
  Image,
  Text,
  Wrap,
} from "@chakra-ui/react";

const STATUS_LABELS = {
  FINISHED: "Finished",
  RELEASING: "Ongoing",
  NOT_YET_RELEASED: "Not yet released",
  CANCELLED: "Cancelled",
  HIATUS: "Hiatus",
};

function AnimeInfoCard({ title, img, synopsis, genres = [], status, watchLinks = [] }) {
  return (
    <Flex
      justifyContent="center"
      alignItems="flex-start"
      maxWidth="1400px"
      margin="auto"
      flexWrap="wrap"
      padding="10"
    >
      <Image boxSize="400px" objectFit="contain" src={img} alt={title} padding="4" />
      <Grid templateRows="auto 1fr auto" gap={4} maxWidth="700px">
        <Box>
          <Container padding="0">
            <Heading size="lg">{title}</Heading>
          </Container>
          <Text fontSize="sm" fontWeight="light">
            {genres.join(", ")}
          </Text>
          <Text color="green.400">{STATUS_LABELS[status] ?? status}</Text>
        </Box>
        <Container fontStyle="italic" fontWeight="light" padding="0" whiteSpace="pre-line">
          {synopsis}
        </Container>
        {watchLinks.length > 0 && (
          <Box>
            <Text fontWeight="semibold" marginBottom={2}>
              Where to watch
            </Text>
            <Wrap>
              {watchLinks.map((link) => (
                <Button
                  key={link.url}
                  as="a"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="sm"
                  colorScheme="teal"
                  variant="outline"
                >
                  {link.site}
                </Button>
              ))}
            </Wrap>
          </Box>
        )}
      </Grid>
    </Flex>
  );
}

export default AnimeInfoCard;
