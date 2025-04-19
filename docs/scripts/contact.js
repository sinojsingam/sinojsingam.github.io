
const x = 53.2313
const y = 7.46519


var map = L.map('map').setView([x,y], 6);

var osmBaseLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png', {
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
	subdomains: 'abcd',
	maxZoom: 10,
    minZoom: 2
});
osmBaseLayer.addTo(map);

var marker = L.marker([x,y]).bindPopup('Currently in Tartu, willing to relocate').addTo(map);
