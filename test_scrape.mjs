import https from 'https';

const url = 'https://xpertpharma.com.mx/panorama-medico-gelan-plus-prixz-tenmo-microbiota-enero-2026/?nocache=' + Date.now();

https.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        const index = data.indexOf('YADIRA-HERNANDEZ');
        if (index !== -1) {
            console.log("YADIRA IMAGE FOUND! Context:");
            console.log(data.substring(index - 400, index + 200));
        } else {
            console.log("CRITICAL ERROR: Yadira image string NOT found in the HTML at all!");
        }
    });
});
