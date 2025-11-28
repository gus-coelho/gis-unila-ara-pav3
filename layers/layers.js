var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Pavimento3_2 = new ol.format.GeoJSON();
var features_Pavimento3_2 = format_Pavimento3_2.readFeatures(json_Pavimento3_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pavimento3_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pavimento3_2.addFeatures(features_Pavimento3_2);
var lyr_Pavimento3_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pavimento3_2, 
                style: style_Pavimento3_2,
                popuplayertitle: 'Pavimento3',
                interactive: true,
    title: 'Pavimento3<br />\
    <img src="styles/legend/Pavimento3_2_0.png" /> 50,5 - 75,6<br />\
    <img src="styles/legend/Pavimento3_2_1.png" /> 75,6 - 90,1<br />\
    <img src="styles/legend/Pavimento3_2_2.png" /> 90,1 - 110,4<br />\
    <img src="styles/legend/Pavimento3_2_3.png" /> 110,4 - 117<br />\
    <img src="styles/legend/Pavimento3_2_4.png" /> 117 - 119,4<br />\
    <img src="styles/legend/Pavimento3_2_5.png" /> 119,4 - 506,7<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_Pavimento3_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_GoogleHybrid_1,lyr_Pavimento3_2];
lyr_Pavimento3_2.set('fieldAliases', {'id': 'id', 'nome': 'Nome', 'area': 'Área', 'uso': 'Uso', 'capacidade': 'Capacidade', });
lyr_Pavimento3_2.set('fieldImages', {'id': 'TextEdit', 'nome': 'TextEdit', 'area': 'TextEdit', 'uso': 'TextEdit', 'capacidade': 'TextEdit', });
lyr_Pavimento3_2.set('fieldLabels', {'id': 'inline label - visible with data', 'nome': 'inline label - visible with data', 'area': 'inline label - visible with data', 'uso': 'inline label - visible with data', 'capacidade': 'inline label - visible with data', });
lyr_Pavimento3_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});