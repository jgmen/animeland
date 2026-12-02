import {
  Card,
  CardBody,
  Center,
  Heading,
  Image,
  Stack,
  StackDivider,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";

function AnimeCard({ image, title, animeId }) {
  return (
    <Card maxW="170px" _hover={{ bg: "gray.600" }} transition="0.5s">
      <Link to={`/animes/${animeId}`}>
        <CardBody>
          <Stack divider={<StackDivider />} spacing="2">
            <Image
              src={image}
              boxSize="200px"
              objectFit="contain"
              alt={title}
              borderRadius="10"
            />
            <Center>
              <Heading size="sm">{title}</Heading>
            </Center>
          </Stack>
        </CardBody>
      </Link>
    </Card>
  );
}

export default AnimeCard;
