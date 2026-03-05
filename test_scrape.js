const https = require('https');

const url = 'https://xpertpharma.com.mx/panorama-medico-gelan-plus-prixz-tenmo-microbiota-enero-2026/?nocache=' + Date.now();

https.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        let widgetMatch = data.match(/Revista Digital[\s\S]*?<img[^>]+src=["']([^"']+)["']/i);
        if (!widgetMatch) {
            widgetMatch = data.match(/id="custom_html-5"[\s\S]*?<img[^>]+src=["']([^"']+)["']/i);
        }

        console.log("Source HTML Length: ", data.length);
        if (widgetMatch) {
            console.log("Found Cover Image: ", widgetMatch[1]);

            // Verificamos si es Yadira 
            if (widgetMatch[1].includes('YADIRA')) {
                console.log("Success: Yadira cover found in direct fetch!");
            } else {
                console.log("Warning: Image found but it is NOT Yadira.");
            }
        } else {
            console.log("Error: Widget match totally failed.");
        }
    });
}).on("error", (err) => {
    console.log("Error: " + err.message);
});
