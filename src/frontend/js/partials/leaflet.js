

import L from "leaflet";

// * Default marker icon
const DefaultIcon = L.icon({
  iconUrl: "/images/defaults/marker/marker-icon.png",
  shadowUrl: "/images/defaults/marker/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

let marker = null;
let map = null;


// * Check connection to internet
const checkConnection = () => {
    return navigator.onLine;
}

// * Convert address to geocoding
export async function geocodeAddress(address) {
    try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`;
        const res = await fetch(url);
        const data = await res.json();
        if (!data.length) return null;
        return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
    } catch (err) {
        console.error("Error geocoding address:", err);
        return null;
    }
}



// * Setting map
export const initializeMap = async (containerId , city , country , defaultZoom = 13) => {

    // * First get city cordinates
    const cityCoords = await geocodeAddress(`${city} , ${country}`) || {lat: 35.6892 , lng: 51.3890}; // * Default locatin

    // * Made map with default location
    map = L.map(containerId).setView([cityCoords.lat , cityCoords.lng] , defaultZoom); // * Default location

    // * Adding a map initially online or offline
    loadLayer(map);

    // * Allow the user to select a location on the map
    map.on('click' , (e) => {

                    // * Get lat , lng
        const lat = e.latlng.lat;
        const lng = e.latlng.lng;

        // * Show marker on selected location
        if(marker) {
            marker.setLatLng([lat , lng]);
        }else{
            marker = L.marker([lat , lng]).addTo(map); // * If marker is not exists. add marker
        }

        // * Save lat , lng in form value for send to server and save in DB
        document.getElementById("latitude").value = lat;
        document.getElementById("longitude").value = lng;


    });

    // * Add Search
    const searchInput = document.getElementById("map-search");
    const searchBtn = document.getElementById("map-search-btn");

    searchBtn.addEventListener("click" , async () => {
        const query = searchInput.value.trim()

        // * If user do not search
        if(!query) return;

        // * Limit search address bt city and country
        const fullAddress = `${query} , ${city} , ${country}`;
        const coords = await geocodeAddress(fullAddress);

        if(coords){
            map.setView([coords.lat , coords.lng] , 16); // * More zoom on street
            if(marker){
                marker.setLatLng([coords.lat , coords.lng]); // * Set new location for marker if was exist
            }

            // * Save in hidden inputs for sending to server and save in DB
            document.getElementById("latitude").value = coords.lat;
            document.getElementById("longitude").value = coords.lng;

        }else{
            alert("Address not found!");
        }

    });

}


// * Load map layer for (online or offline)
const loadLayer = () => {


    L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }
  ).addTo(map);
    // if(checkConnection()){
    //     // * For online status
        
    //     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' , {
    //         attribution: '&copy; OpenStreetMap contributors'
    //     }).addTo(map);
    // }else{
    //     // * For offline status
        // L.tileLayer('path/to/local/tiles/{z}/{x}/{y}.png' , {
        //     attribution: '&copy; OpenStreetMap contributors'
        // }).addTo(map);
    // }
}


// * Load map and layers
document.addEventListener("DOMContentLoaded" , async () => {
    // * For webpack beacuse this element is not exist in other modules
    const mapElement = document.getElementById("map");
    if(mapElement){
        // * Because the city and country fields initially have no value
        const city = document.getElementById("city")?.value || "Tehran";
        const country = document.getElementById("country")?.value || "Iran";

        await initializeMap("map" , city , country);
    }

});
