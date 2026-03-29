

const timeTool = {
    functionDeclarations: [{
        name: "get_current_time",
        description: "Get the current time for a specific timezone",
        parameters: {
            type: "object",
            properties: {
                timeZone: {
                    type: "string",
                    description: "The Time zone eg. America/New_York",
                },
            },
            required: ["timeZone"],
        },
    }],
}

async function get_current_time(timeZone) {
    const now = new Date();

    // 2. Specify the target time zone using an IANA time zone name (e.g., "America/New_York", "Australia/Sydney", "Europe/Rome").
  

    // 3. Use Intl.DateTimeFormat to format the date string in the target time zone.
    const options = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: timeZone,
        // Optional: add other options like dateStyle: 'full' or timeZoneName: 'short'
    };

    const specificTime = new Intl.DateTimeFormat('en-US', options).format(now);

    return specificTime
}

export default get_current_time
export {timeTool}