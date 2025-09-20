// Function to handle logging messages to the test server API
const Log = async (stack, level, package_name, message) => {
    // API endpoint from your documentation
    const LOG_API_ENDPOINT = 'http://20.244.56.144/evaluation-service/logs';

    // Validate parameters based on constraints
    const validStacks = ['backend', 'frontend'];
    const validLevels = ['debug', 'info', 'warn', 'error', 'fatal'];

    if (!validStacks.includes(stack.toLowerCase())) {
        console.error('Log Error: Invalid stack provided.');
        return;
    }
    if (!validLevels.includes(level.toLowerCase())) {
        console.error('Log Error: Invalid level provided.');
        return;
    }

    try {
        const response = await fetch(LOG_API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // Add Authorization header if required by other documentation
            },
            body: JSON.stringify({
                stack: stack.toLowerCase(),
                level: level.toLowerCase(),
                package: package_name.toLowerCase(),
                message: message,
            }),
        });

        // The documentation does not specify a response format, but we can check if the request was successful
        if (!response.ok) {
            console.error(`Failed to log message. Status: ${response.status}`);
        }
    } catch (error) {
        console.error('Network Error: Could not send log to the test server.', error);
    }
};

export default Log;