
const x = 54.4381
const y = 11.1951
var map = L.map('map').setView([x,y], 7);

var osmBaseLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png', {
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
	subdomains: 'abcd',
	maxZoom: 10,
    minZoom: 2
});
osmBaseLayer.addTo(map);

var marker = L.marker([x,y]).bindPopup('Willing to relocate').addTo(map);
