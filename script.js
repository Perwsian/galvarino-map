const map = L.map('map').setView([-38.255, -72.779], 15);

// Mapa base
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

// Lugares de Galvarino
const lugares = [
    {
        nombre: "Restaurante El Parron",
        tipo: "Restaurante",
        coords: [-38.2555, -72.7785]
    },
    {
        nombre: "COPEC",
        tipo: "Servicentro",
        coords: [-38.2540, -72.7800]
    },
    {
        nombre: "Farmacias Dr. Simi",
        tipo: "Farmacia",
        coords: [-38.2558, -72.7792]
    },
    {
        nombre: "Chi Li Tienda Comercial China",
        tipo: "Tienda",
        coords: [-38.2552, -72.7789]
    }
];

// Crear marcadores
lugares.forEach(lugar => {

    L.marker(lugar.coords)
    .addTo(map)
    .bindPopup(`
        <h3>${lugar.nombre}</h3>
        <p>${lugar.tipo}</p>
    `);

});
