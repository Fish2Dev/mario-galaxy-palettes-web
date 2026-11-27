async function copyHex(hex) {
    try {
        await navigator.clipboard.writeText(hex);
    } catch(err) {
        console.error("Failed to copy hex code", err)
    }
}