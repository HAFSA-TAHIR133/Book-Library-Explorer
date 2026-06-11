import SearchBar from "../components/SearchBar.jsx";
import { Box, Typography } from "@mui/material";

function Home() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        gap: 3,
        backgroundColor:"black",
        color:"white"
      }}
    >
      <Typography variant="h2" fontWeight="bold">
        Book Library Explorer
      </Typography>

      <SearchBar />
    </Box>
  );
}

export default Home;