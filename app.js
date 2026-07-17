const ENCRYPTED_MASTER_KEY = "U2FsdGVkX1+3QSxBvSEZvzuiPvHvANGP7egjjpbRuda58AXn/6GInuqwA6Hy31xXXT/67zFz6CTgRwqvrqMTVN0ePslItgFmD9iJuPHIi9M="; 

// !!! SEM VLOŽ ID SVÉHO BINU Z JSONBIN !!!
const BIN_ID = "6a58a404da38895dfe651faa"; 

function getMasterKey() {
    let decryptedKey = localStorage.getItem('decrypted_master_key');
    if (decryptedKey) {
        return decryptedKey;
    }

    const password = prompt("Zadej své tajné heslo pro dešifrování Master Key:");
    if (!password) {
        alert("Bez hesla nelze synchronizovat data.");
        return null;
    }

    try {
        const bytes = CryptoJS.AES.decrypt(ENCRYPTED_MASTER_KEY, password);
        const originalKey = bytes.toString(CryptoJS.enc.Utf8);

        if (originalKey.length > 0) {
            localStorage.setItem('decrypted_master_key', originalKey);
            document.getElementById('status-dot').className = 'dot-green';
            document.getElementById('status-dot').title = 'Připojeno';
            alert("Klíč úspěšně dešifrován a uložen do zařízení!");
            return originalKey;
        } else {
            throw new Error("Špatné heslo");
        }
    } catch (error) {
        alert("Chybné heslo! Nepodařilo se dešifrovat přístupový klíč.");
        return null;
    }
}

// Nová funkce pro stažení dat z JSONBin
async function nactiDataZJsonBin(apiKey) {
    if (BIN_ID === "SEM_VLOZ_ID_SVEHO_BINU") {
        alert("Chyba: Nezapomeň do app.js vložit své BIN_ID!");
        return;
    }

    try {
        const response = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, {
            method: 'GET',
            headers: {
                'X-Master-Key': apiKey
            }
        });

        if (!response.ok) {
            throw new Error("Nepodařilo se stáhnout data ze serveru.");
        }

        const data = await response.json();
        console.log("Úspěšně stažená data:", data.record);
        alert("Data úspěšně synchronizována!");
        
        // Sem pak v dalším kroku naprogramujeme zobrazení dat na obrazovku!
        
    } catch (error) {
        console.error("Chyba při stahování:", error);
        alert("Chyba při stahování dat. Zkontroluj konzoli.");
    }
}

document.getElementById('btn-sync').addEventListener('click', () => {
    const key = getMasterKey();
    if (key) {
        // Pokud klíč máme, rovnou spustíme stahování dat
        nactiDataZJsonBin(key);
    }
});