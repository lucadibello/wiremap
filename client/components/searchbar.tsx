import {
  Input,
  IconButton,
  InputGroup,
  InputRightElement,
} from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";

function SearchBar() {
  return (
    <InputGroup maxWidth={300} ml="4">
      <Input type="text" placeholder="Search..." />
      <InputRightElement>
        <IconButton
          aria-label="Search"
          icon={<SearchIcon />}
          colorScheme="teal"
        />
      </InputRightElement>
    </InputGroup>
  );
}

export default SearchBar;
