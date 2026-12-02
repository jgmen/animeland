import { Box, Spinner } from "@chakra-ui/react";

function Loader() {
  return (
    <Box padding={10}>
      <Spinner size="xl" thickness="4px" speed="0.8s" color="teal.300" />
    </Box>
  );
}

export default Loader;
