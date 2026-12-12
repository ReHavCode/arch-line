

// * Get lat , lng by search street
export async function geocodeAddress(address) {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.length) return null;

    return {
        lat: Number(data[0].lat),
        lng: Number(data[0].lon),
    };
}



