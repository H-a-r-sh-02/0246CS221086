import React, { useState } from 'react';
import {
    Container,
    Typography,
    TextField,
    Button,
    Grid,
    Paper,
    Box,
    Alert,
} from '@mui/material';
import validator from 'validator';
import Log from '../../../Logging Middleware/Log'; // Correct path for the import

const initialUrlsState = Array(5).fill({
    originalUrl: '',
    validity: '30', // Default validity is 30 minutes
    customCode: '',
    result: null,
    error: null,
});

const UrlShortenerPage = () => {
    const [urls, setUrls] = useState(initialUrlsState);

    const handleInputChange = (index, field) => (event) => {
        const newUrls = [...urls];
        newUrls[index][field] = event.target.value;
        // Clear previous error and result on new input
        newUrls[index].error = null;
        newUrls[index].result = null;
        setUrls(newUrls);
    };

    const validateInput = (urlData) => {
        if (!urlData.originalUrl) {
            return 'URL is required.';
        }
        if (!validator.isURL(urlData.originalUrl, { require_protocol: true })) {
            return 'Invalid URL format. Please include http:// or https://';
        }
        if (urlData.validity && !validator.isInt(urlData.validity, { min: 1 })) {
            return 'Validity period must be a positive integer.';
        }
        if (urlData.customCode && !/^[a-zA-Z0-9]+$/.test(urlData.customCode)) {
            return 'Custom shortcode must be alphanumeric.';
        }
        return null; // No errors
    };

    const handleSubmit = async (index) => {
        const urlToShorten = urls[index];
        const validationError = validateInput(urlToShorten);

        const newUrls = [...urls];
        newUrls[index].error = validationError;
        setUrls(newUrls);

        if (validationError) {
            Log('frontend', 'warn', 'url-shortener-form', `Client-side validation failed for URL #${index + 1}: ${validationError}`);
            return;
        }

        try {
            Log('frontend', 'info', 'url-shortener-api', `Attempting to shorten URL #${index + 1}.`);
            
            const response = await fetch('/api/shorten', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    originalUrl: urlToShorten.originalUrl,
                    validityInMinutes: urlToShorten.validity,
                    preferredShortcode: urlToShorten.customCode,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                Log('frontend', 'info', 'url-shortener-api', `Successfully shortened URL #${index + 1}: ${data.shortenedUrl}`);
                newUrls[index].result = data;
            } else {
                Log('frontend', 'error', 'url-shortener-api', `API responded with error for URL #${index + 1}: ${data.error}`);
                newUrls[index].error = data.error || 'Something went wrong.';
            }
        } catch (error) {
            Log('frontend', 'fatal', 'url-shortener-api', `Network failure during URL shortening for URL #${index + 1}: ${error.message}`);
            newUrls[index].error = 'Failed to connect to the backend.';
        }
        setUrls([...newUrls]);
    };

    return (
        <Container component={Paper} sx={{ p: 4, mt: 4 }}>
            <Typography variant="h4" gutterBottom>
                URL Shortener Page
            </Typography>
            <Typography variant="body1" sx={{ mb: 4 }}>
                Shorten up to 5 URLs concurrently.
            </Typography>
            <Grid container spacing={4}>
                {urls.map((url, index) => (
                    <Grid item xs={12} md={6} lg={4} key={index}>
                        <Box sx={{ border: '1px solid #ccc', p: 2, borderRadius: 2 }}>
                            <Typography variant="h6">URL #{index + 1}</Typography>
                            <TextField
                                fullWidth
                                label="Original long URL"
                                value={url.originalUrl}
                                onChange={handleInputChange(index, 'originalUrl')}
                                margin="normal"
                                required
                            />
                            <TextField
                                fullWidth
                                label="Optional validity period (in minutes)"
                                type="number"
                                value={url.validity}
                                onChange={handleInputChange(index, 'validity')}
                                margin="normal"
                            />
                            <TextField
                                fullWidth
                                label="Optional preferred shortcode"
                                value={url.customCode}
                                onChange={handleInputChange(index, 'customCode')}
                                margin="normal"
                            />
                            <Button
                                variant="contained"
                                onClick={() => handleSubmit(index)}
                                sx={{ mt: 2 }}
                            >
                                Shorten URL
                            </Button>

                            {url.error && (
                                <Box sx={{ mt: 2 }}>
                                    <Alert severity="error">{url.error}</Alert>
                                </Box>
                            )}
                            
                            {url.result && (
                                <Box sx={{ mt: 2, p: 2, bgcolor: 'success.light', borderRadius: 1 }}>
                                    <Typography variant="body1">
                                        Shortened Link:
                                        <a href={url.result.shortenedUrl} target="_blank" rel="noopener noreferrer">
                                            {url.result.shortenedUrl}
                                        </a>
                                    </Typography>
                                    <Typography variant="body2">
                                        Original URL: {url.result.originalUrl}
                                    </Typography>
                                    <Typography variant="body2">
                                        Expiry Date: {new Date(url.result.expiryDate).toLocaleString()}
                                    </Typography>
                                </Box>
                            )}
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};

export default UrlShortenerPage;