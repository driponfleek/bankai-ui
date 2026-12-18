export { default as debounce } from 'lodash.debounce';
export { default as throttle } from 'lodash.throttle';
export const reducer = (currentState, updates) => ({
    ...currentState,
    ...updates,
});

/**
 * Downloads data as a formatted JSON file in the browser.
 * @param {Object} data - Data to save; written with 4-space indentation
 * @param {string} fileName - Name for the downloaded file, e.g. 'seeds.json'
 */
export const downloadJSONFile = (data, fileName) => {
    const blob = new Blob([JSON.stringify(data, undefined, 4)], {
        type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
};
