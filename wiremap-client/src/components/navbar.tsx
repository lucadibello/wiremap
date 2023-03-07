import { ArrowForwardIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "./searchbar";

type LinkItem = {
  label: string;
  to: string;
};

type NavbarProps = {
  links: LinkItem[];
};

const Navbar = ({ links }: NavbarProps) => {
  const colors = useColorModeValue(
    ["gray.50", "gray.50", "blue.50"],
    ["gray.900", "gray.900", "blue.900"]
  );
  const [tabIndex, setTabIndex] = useState(0);
  const bg = colors[tabIndex];
  return (
    <Box bg={bg} mb="4">
      <Box maxW="6xl" mx="auto" px={{ base: "6", md: "8" }}>
        <div
          style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}
        >
          {links.map((link) => (
            <Button key={link.label} colorScheme="teal" variant="ghost">
              <Link to={link.to}>{link.label}</Link>
            </Button>
          ))}
          <Button
            ml="auto"
            alignContent={"center"}
            alignItems={"center"}
            rightIcon={<ArrowForwardIcon />}
            colorScheme="teal"
            variant="outline"
            as={Link}
            to="/call-us"
          >
            Call us
          </Button>
          <SearchBar />
        </div>
      </Box>
    </Box>
  );
};

export default Navbar;
