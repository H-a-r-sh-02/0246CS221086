import React, { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Box,
    Collapse,
    IconButton,
    CircularProgress,
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
// import Log from '../utils/Log'; // Logging disabled for frontend-only

// Helper component for displaying a single row with collapsible details
const Row = ({ url }) => {
    const [open, setOpen] = useState(false);

    return (
        <>
            <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
                <TableCell>
                    <IconButton aria-label="expand row" size="small" onClick={() => setOpen(!open)}>
                        {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                    </IconButton>
                </TableCell>
                <TableCell component="th" scope="row">
                    <a href={url.originalUrl} target="_blank" rel="noopener noreferrer">
                        {url.originalUrl}
                    </a>
                </TableCell>
                <TableCell>
                    <a href={`http://localhost:3000/${url.shortCode}`} target="_blank" rel="noopener noreferrer">
                        http://localhost:3000/{url.shortCode}
                    </a>
                </TableCell>
                <TableCell>{new Date(url.createdAt).toLocaleString()}</TableCell>
                <TableCell>{new Date(url.expiryDate).toLocaleString()}</TableCell>
                <TableCell>{url.clicks.length}</TableCell>
            </TableRow>
            <TableRow>
                <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
                    <Collapse in={open} timeout="auto" unmountOnExit>
                        <Box sx={{ margin: 1 }}>
                            <Typography variant="h6" gutterBottom component="div">
                                Detailed Click Data
                            </Typography>
                            {url.clicks.length === 0 ? (
                                <Typography variant="body2" color="text.secondary">No click data available.</Typography>
                            ) : (
                                <Table size="small" aria-label="purchases">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 'bold' }}>Timestamp</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>Source</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>Location</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {url.clicks.map((click, i) => (
                                            <TableRow key={i}>
                                                <TableCell>{new Date(click.timestamp).toLocaleString()}</TableCell>
                                                <TableCell>{click.referrer || 'Direct'}</TableCell>
                                                <TableCell>{`${click.geo?.city || 'Unknown'}, ${click.geo?.country || 'Unknown'}`}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            )}
                        </Box>
                    </Collapse>
                </TableCell>
            </TableRow>
        </>
    );
};

// Main component for the statistics page
const UrlStatsPage = () => {
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            setLoading(true);
            setError(null);
            try {
                // Log('frontend', 'info', 'stats-api', 'Attempting to fetch URL statistics.');
                
                // --- Mocking the API call for stats ---
                await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay

                // Generate some mock data
                const mockStats = [
                    {
                        originalUrl: 'https://www.google.com/search?q=material+ui+react',
                        shortCode: 'googl1',
                        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
                        expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
                        clicks: [
                            { timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), referrer: 'https://www.example.com', ip: '192.168.1.1', geo: { country: 'USA', city: 'New York' } },
                            { timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), referrer: 'https://www.another.site', ip: '10.0.0.5', geo: { country: 'Canada', city: 'Toronto' } },
                        ],
                    },
                    {
                        originalUrl: 'https://mui.com/material-ui/react-button/',
                        shortCode: 'muibtn',
                        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
                        expiryDate: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 minutes from now
                        clicks: [
                            { timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(), referrer: '', ip: '172.16.0.10', geo: { country: 'UK', city: 'London' } },
                        ],
                    },
                    {
                        originalUrl: 'https://react.dev/learn/understanding-your-ui',
                        shortCode: 'reactui',
                        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
                        expiryDate: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago (expired)
                        clicks: [], // No clicks
                    },
                     {
                        originalUrl: 'https://github.com/facebook/react',
                        shortCode: 'ghreact',
                        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
                        expiryDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days from now
                        clicks: [
                            { timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(), referrer: 'https://reddit.com', ip: '203.0.113.45', geo: { country: 'Australia', city: 'Sydney' } },
                            { timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), referrer: 'https://twitter.com', ip: '198.51.100.22', geo: { country: 'Japan', city: 'Tokyo' } },
                            { timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(), referrer: '', ip: '192.0.2.11', geo: { country: 'Germany', city: 'Berlin' } },
                        ],
                    },
                ];

                // Log('frontend', 'info', 'stats-api', 'Successfully fetched URL statistics (mock data).');
                setStats(mockStats);
            } catch (err) {
                // Log('frontend', 'fatal', 'stats-api', `Mock API error while fetching stats: ${err.message}`);
                setError('Failed to load statistics.');
                console.error('Failed to fetch statistics (mock):', err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []); // Empty dependency array ensures this effect runs only once on mount

    return (
        <Container component={Paper} sx={{ p: 4 }}>
            <Typography variant="h4" gutterBottom>
                URL Shortener Statistics Page
            </Typography>
            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <CircularProgress />
                    <Typography variant="h6" sx={{ ml: 2 }}>Loading statistics...</Typography>
                </Box>
            ) : error ? (
                <Typography variant="body1" color="error" sx={{ mt: 2 }}>{error}</Typography>
            ) : stats.length === 0 ? (
                <Typography variant="body1" sx={{ mt: 2 }}>No shortened URLs found. Shorten some URLs on the other page!</Typography>
            ) : (
                <TableContainer component={Paper} elevation={3}>
                    <Table aria-label="collapsible table">
                        <TableHead sx={{ bgcolor: 'primary.light' }}>
                            <TableRow>
                                <TableCell /> {/* Empty cell for the expand/collapse button */}
                                <TableCell sx={{ fontWeight: 'bold', color: 'primary.contrastText' }}>Original URL</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', color: 'primary.contrastText' }}>Shortened URL</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', color: 'primary.contrastText' }}>Creation Date</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', color: 'primary.contrastText' }}>Expiry Date</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', color: 'primary.contrastText' }}>Total Clicks</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {stats.map((url) => (
                                <Row key={url.shortCode} url={url} />
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Container>
    );
};

export default UrlStatsPage;