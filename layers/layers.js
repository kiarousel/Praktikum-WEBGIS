var wms_layers = [];


        var lyr_Positronretina_0 = new ol.layer.Tile({
            'title': 'Positron (retina)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png'
            })
        });
var format_JaringanJalan_1 = new ol.format.GeoJSON();
var features_JaringanJalan_1 = format_JaringanJalan_1.readFeatures(json_JaringanJalan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanJalan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanJalan_1.addFeatures(features_JaringanJalan_1);
var lyr_JaringanJalan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanJalan_1, 
                style: style_JaringanJalan_1,
                popuplayertitle: 'Jaringan Jalan',
                interactive: true,
                title: '<img src="styles/legend/JaringanJalan_1.png" /> Jaringan Jalan'
            });
var format_AreaKomersil_2 = new ol.format.GeoJSON();
var features_AreaKomersil_2 = format_AreaKomersil_2.readFeatures(json_AreaKomersil_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaKomersil_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaKomersil_2.addFeatures(features_AreaKomersil_2);
var lyr_AreaKomersil_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaKomersil_2, 
                style: style_AreaKomersil_2,
                popuplayertitle: 'Area Komersil',
                interactive: true,
                title: '<img src="styles/legend/AreaKomersil_2.png" /> Area Komersil'
            });
var format_AreaPerumahan_3 = new ol.format.GeoJSON();
var features_AreaPerumahan_3 = format_AreaPerumahan_3.readFeatures(json_AreaPerumahan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaPerumahan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaPerumahan_3.addFeatures(features_AreaPerumahan_3);
var lyr_AreaPerumahan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaPerumahan_3, 
                style: style_AreaPerumahan_3,
                popuplayertitle: 'Area Perumahan',
                interactive: true,
                title: '<img src="styles/legend/AreaPerumahan_3.png" /> Area Perumahan'
            });
var format_AreaPublik_4 = new ol.format.GeoJSON();
var features_AreaPublik_4 = format_AreaPublik_4.readFeatures(json_AreaPublik_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaPublik_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaPublik_4.addFeatures(features_AreaPublik_4);
var lyr_AreaPublik_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaPublik_4, 
                style: style_AreaPublik_4,
                popuplayertitle: 'Area Publik',
                interactive: true,
                title: '<img src="styles/legend/AreaPublik_4.png" /> Area Publik'
            });
var format_Halte_5 = new ol.format.GeoJSON();
var features_Halte_5 = format_Halte_5.readFeatures(json_Halte_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Halte_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Halte_5.addFeatures(features_Halte_5);
var lyr_Halte_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Halte_5, 
                style: style_Halte_5,
                popuplayertitle: 'Halte',
                interactive: true,
    title: 'Halte<br />\
    <img src="styles/legend/Halte_5_0.png" /> Halte Ahmad Dahlan<br />\
    <img src="styles/legend/Halte_5_1.png" /> Halte Imam Bonjol<br />\
    <img src="styles/legend/Halte_5_2.png" /> Halte Permata Hijau<br />\
    <img src="styles/legend/Halte_5_3.png" /> Halte Semampir<br />\
    <img src="styles/legend/Halte_5_4.png" /> Halte Semeru<br />' });

lyr_Positronretina_0.setVisible(true);lyr_JaringanJalan_1.setVisible(true);lyr_AreaKomersil_2.setVisible(true);lyr_AreaPerumahan_3.setVisible(true);lyr_AreaPublik_4.setVisible(true);lyr_Halte_5.setVisible(true);
var layersList = [lyr_Positronretina_0,lyr_JaringanJalan_1,lyr_AreaKomersil_2,lyr_AreaPerumahan_3,lyr_AreaPublik_4,lyr_Halte_5];
lyr_JaringanJalan_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Klasifikas': 'Klasifikas', 'ORDE01': 'ORDE01', 'ORDE02': 'ORDE02', 'ORDE03': 'ORDE03', 'ORDE04': 'ORDE04', 'JNSRSR': 'JNSRSR', 'STSJRN': 'STSJRN', 'WADMPR': 'WADMPR', 'WADMKK': 'WADMKK', 'Nama Jalan': 'Nama Jalan', 'SBDATA': 'SBDATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_AreaKomersil_2.set('fieldAliases', {'Zona': 'Zona', 'OBJECTID': 'OBJECTID', 'Nama Halte': 'Nama Halte', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'Jangkauan ': 'Jangkauan ', 'Luas (M2)': 'Luas (M2)', 'Luas Total': 'Luas Total', 'Persentase': 'Persentase', });
lyr_AreaPerumahan_3.set('fieldAliases', {'NAMZON': 'NAMZON', 'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'Jangkauan': 'Jangkauan', 'LuasM2': 'LuasM2', 'LuasAllM2': 'LuasAllM2', 'Persentase': 'Persentase', });
lyr_AreaPublik_4.set('fieldAliases', {'Zona': 'Zona', 'OBJECTID': 'OBJECTID', 'Nama Halte': 'Nama Halte', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'Jangkauan ': 'Jangkauan ', 'Luas (M2)': 'Luas (M2)', 'Luas Total': 'Luas Total', 'Persentase': 'Persentase', });
lyr_Halte_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Nama Halte': 'Nama Halte', 'Jenis': 'Jenis', });
lyr_JaringanJalan_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'Klasifikas': 'TextEdit', 'ORDE01': 'TextEdit', 'ORDE02': 'TextEdit', 'ORDE03': 'TextEdit', 'ORDE04': 'TextEdit', 'JNSRSR': 'TextEdit', 'STSJRN': 'TextEdit', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'Nama Jalan': 'TextEdit', 'SBDATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', });
lyr_AreaKomersil_2.set('fieldImages', {'Zona': 'TextEdit', 'OBJECTID': 'TextEdit', 'Nama Halte': 'TextEdit', 'REMARK': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', 'Jangkauan ': 'TextEdit', 'Luas (M2)': 'TextEdit', 'Luas Total': 'TextEdit', 'Persentase': 'TextEdit', });
lyr_AreaPerumahan_3.set('fieldImages', {'NAMZON': 'TextEdit', 'OBJECTID': 'TextEdit', 'Name': 'TextEdit', 'REMARK': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', 'Jangkauan': 'TextEdit', 'LuasM2': 'TextEdit', 'LuasAllM2': 'TextEdit', 'Persentase': 'TextEdit', });
lyr_AreaPublik_4.set('fieldImages', {'Zona': 'TextEdit', 'OBJECTID': 'TextEdit', 'Nama Halte': 'TextEdit', 'REMARK': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', 'Jangkauan ': 'TextEdit', 'Luas (M2)': 'TextEdit', 'Luas Total': 'TextEdit', 'Persentase': 'TextEdit', });
lyr_Halte_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'Nama Halte': 'TextEdit', 'Jenis': 'TextEdit', });
lyr_JaringanJalan_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'Klasifikas': 'inline label - visible with data', 'ORDE01': 'hidden field', 'ORDE02': 'hidden field', 'ORDE03': 'hidden field', 'ORDE04': 'hidden field', 'JNSRSR': 'hidden field', 'STSJRN': 'hidden field', 'WADMPR': 'hidden field', 'WADMKK': 'hidden field', 'Nama Jalan': 'inline label - visible with data', 'SBDATA': 'hidden field', 'SHAPE_Leng': 'hidden field', 'Shape_Le_1': 'hidden field', });
lyr_AreaKomersil_2.set('fieldLabels', {'Zona': 'hidden field', 'OBJECTID': 'hidden field', 'Nama Halte': 'inline label - visible with data', 'REMARK': 'hidden field', 'type': 'hidden field', 'start': 'hidden field', 'Jangkauan ': 'hidden field', 'Luas (M2)': 'inline label - visible with data', 'Luas Total': 'hidden field', 'Persentase': 'hidden field', });
lyr_AreaPerumahan_3.set('fieldLabels', {'NAMZON': 'hidden field', 'OBJECTID': 'hidden field', 'Name': 'inline label - visible with data', 'REMARK': 'hidden field', 'type': 'hidden field', 'start': 'hidden field', 'Jangkauan': 'hidden field', 'LuasM2': 'inline label - visible with data', 'LuasAllM2': 'hidden field', 'Persentase': 'hidden field', });
lyr_AreaPublik_4.set('fieldLabels', {'Zona': 'hidden field', 'OBJECTID': 'hidden field', 'Nama Halte': 'inline label - visible with data', 'REMARK': 'hidden field', 'type': 'hidden field', 'start': 'hidden field', 'Jangkauan ': 'hidden field', 'Luas (M2)': 'inline label - visible with data', 'Luas Total': 'hidden field', 'Persentase': 'hidden field', });
lyr_Halte_5.set('fieldLabels', {'OBJECTID': 'hidden field', 'Nama Halte': 'inline label - visible with data', 'Jenis': 'hidden field', });
lyr_Halte_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});