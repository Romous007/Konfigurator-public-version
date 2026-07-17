const ENCRYPTED_MASTER_KEY = "U2FsdGVkX1+3QSxBvSEZvzuiPvHvANGP7egjjpbRuda58AXn/6GInuqwA6Hy31xXXT/67zFz6CTgRwqvrqMTVN0ePslItgFmD9iJuPHIi9M="; 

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

document.getElementById('btn-sync').addEventListener('click', () => {
    const key = getMasterKey();
    if (key) {
        console.log("Máš funkční klíč!", key);
    }
});