import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Container,
    CssBaseline, // Add CssBaseline for consistent styling
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles'; // For custom theme
import UrlShortenerPage from './components/UrlShortnerPage';
import UrlStatsPage from './components/UrlStatsPage';

// Define a simple custom theme
const theme = createTheme({
    palette: {
        primary: {
            main: '#3f51b5', // A shade of blue
        },
        secondary: {
            main: '#f50057', // A shade of pink
        },
    },
    typography: {
        h4: {
            fontWeight: 600,
        },
        h6: {
            fontWeight: 500,
        },
    },
});

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline /> {/* Apply global CSS baseline */}
            <Router>
                <AppBar position="static">
                    <Toolbar>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            URL Shortener
                        </Typography>
                        <Button color="inherit" component={Link} to="/">Shorten URL</Button>
                        <Button color="inherit" component={Link} to="/stats">Statistics</Button>
                    </Toolbar>
                </AppBar>
                <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                    <Routes>
                        <Route path="/" element={<UrlShortenerPage />} />
                        <Route path="/stats" element={<UrlStatsPage />} />
                    </Routes>
                </Container>
            </Router>
        </ThemeProvider>
    );
}

export default App;