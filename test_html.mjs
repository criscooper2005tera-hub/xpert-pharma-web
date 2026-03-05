import https from 'https';

const url = 'https://xpertpharma.com.mx/panorama-medico-gelan-plus-prixz-tenmo-microbiota-enero-2026/?nocache=' + Date.now();

https.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        let blockMatch = data.match(/<div[^>]*id="custom_html-5"[^>]*>([\s\S]*?)<\/div>/i);
        if (blockMatch) {
            console.log("=== WIDGET HTML ===");
            console.log(blockMatch[1]);
        } else {
            console.log("No custom_html-5 found, searching for 'Revista Digital'");
            let revMatch = data.match(/Revista Digital([\s\S]{0,1000})/i);
            if (revMatch) {
                console.log(revMatch[1]);
            }
        }
    });
}).on("error", (err) => {
    console.log("Error: " + err.message);
});
