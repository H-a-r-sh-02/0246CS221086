import React, { useState } from 'react';
import {
    TextField,
    Button,
    Box,
    Typography,
    IconButton,
    CircularProgress,
    Snackbar,
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import MuiAlert from '@mui/material/Alert';
import validator from 'validator';

// Alert component for Snackbar
const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const UrlInputBlock = ({ index, urlData, onInputChange, onSubmit }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        setSnackbarOpen(true);
    };

    const handleCloseSnackbar = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setSnackbarOpen(false);
    };

    const handleSubmitClick = async () => {
        setIsLoading(true);
        await onSubmit(index); // This will trigger the handleSubmit in parent
        setIsLoading(false);
    };

    const isUrlShortened = urlData.result !== null;

    return (
        <Box sx={{ border: '1px solid #e0e0e0', p: 3, borderRadius: 2, bgcolor: isUrlShortened ? '#e8f5e9' : 'background.paper', boxShadow: 1 }}>
            <Typography variant="h6" gutterBottom color="primary">
                URL #{index + 1}
            </Typography>
            <TextField
                fullWidth
                label="Original long URL"
                value={urlData.originalUrl}
                onChange={onInputChange('originalUrl')}
                margin="normal"
                required
                error={!!urlData.error}
                helperText={urlData.error}
            />
            <TextField
                fullWidth
                label="Optional validity period (in minutes)"
                type="number"
                value={urlData.validity}
                onChange={onInputChange('validity')}
                margin="normal"
            />
            <TextField
                fullWidth
                label="Optional preferred shortcode"
                value={urlData.customCode}
                onChange={onInputChange('customCode')}
                margin="normal"
            />
            <Button
                variant="contained"
                onClick={handleSubmitClick}
                sx={{ mt: 2 }}
                disabled={isLoading}
                startIcon={isLoading && <CircularProgress size={20} color="inherit" />}
            >
                {isLoading ? 'Shortening...' : 'Shorten URL'}
            </Button>

            {urlData.result && (
                <Box sx={{ mt: 2, p: 2, bgcolor: 'success.main', color: 'white', borderRadius: 1 }}>
                    <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', wordBreak: 'break-all' }}>
                        Shortened Link:
                        <a href={urlData.result.shortenedUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'white', marginLeft: 8 }}>
                            {urlData.result.shortenedUrl}
                        </a>
                        <IconButton size="small" onClick={() => handleCopy(urlData.result.shortenedUrl)} sx={{ color: 'white', ml: 1 }}>
                            <ContentCopyIcon fontSize="small" />
                        </IconButton>
                    </Typography>
                    <Typography variant="body2">
                        Original URL: {urlData.result.originalUrl}
                    </Typography>
                    <Typography variant="body2">
                        Expiry Date: {new Date(urlData.result.expiryDate).toLocaleString()}
                    </Typography>
                </Box>
            )}

            <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={handleCloseSnackbar}>
                <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
                    Copied to clipboard!
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default UrlInputBlock;