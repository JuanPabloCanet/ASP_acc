var wms_layers = [];


        var lyr_DarkMatternolabelsretina_0 = new ol.layer.Tile({
            'title': 'Dark Matter [no labels] (retina)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}@2x.png'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_PNEareas_conservacion_2 = new ol.format.GeoJSON();
var jsonSource_PNEareas_conservacion_2 = new ol.source.Vector({
    attributions: ' ',
});
var lyr_PNEareas_conservacion_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PNEareas_conservacion_2, 
                style: style_PNEareas_conservacion_2,
                popuplayertitle: 'PNE:areas_conservacion',
                interactive: true,
                title: '<img src="styles/legend/PNEareas_conservacion_2.png" /> PNE:areas_conservacion'
            });

fetchWFSPNEareas_conservacion_2Data(lyr_PNEareas_conservacion_2.get('title'), function (error, response) {
    var features_PNEareas_conservacion_2;
    try {
        if (typeof response === "object" && !response.nodeType) {
            // Case JSONP/GeoJSON
            features_PNEareas_conservacion_2 = format_PNEareas_conservacion_2.readFeatures(response);
        } else {
            // Case XML string o DOM
            var parser = new DOMParser();
            var xmlDoc = (typeof response === "string")
                ? parser.parseFromString(response, "text/xml")
                : response;

            // Find GML version from tags
            var gmlFormat;
            if (xmlDoc.getElementsByTagName("gml:featureMember").length > 0) {
                // GML2
                gmlFormat = new ol.format.GML2();
            } else if (xmlDoc.getElementsByTagName("gml:featureMembers").length > 0 ||
                    xmlDoc.getElementsByTagName("gml:FeatureCollection").length > 0) {
                // GML3
                gmlFormat = new ol.format.GML3();
            } else {
                // Fallback generico
                gmlFormat = new ol.format.WFS();
            }

            features_PNEareas_conservacion_2 = gmlFormat.readFeatures(xmlDoc, {
                dataProjection: 'EPSG:3857',
                featureProjection: map.getView().getProjection()
            });
        }

        if (features_PNEareas_conservacion_2 && features_PNEareas_conservacion_2.length > 0) {
            jsonSource_PNEareas_conservacion_2.addFeatures(features_PNEareas_conservacion_2);
        } else {
            lyr_PNEareas_conservacion_2.set('title', '<i class="fa-regular fa-triangle-exclamation" title="Parsing Error"></i> ' + lyr_PNEareas_conservacion_2.get('title'));
            console.warn("No features loaded for PNEareas_conservacion_2");
        }
    } catch (e) {
        console.error("Error parsing WFS for PNEareas_conservacion_2:", e);
    }
});
var format_PNEareas_silvestres_protegidas_3 = new ol.format.GeoJSON();
var jsonSource_PNEareas_silvestres_protegidas_3 = new ol.source.Vector({
    attributions: ' ',
});
var lyr_PNEareas_silvestres_protegidas_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PNEareas_silvestres_protegidas_3, 
                style: style_PNEareas_silvestres_protegidas_3,
                popuplayertitle: 'PNE:areas_silvestres_protegidas',
                interactive: true,
                title: '<img src="styles/legend/PNEareas_silvestres_protegidas_3.png" /> PNE:areas_silvestres_protegidas'
            });

fetchWFSPNEareas_silvestres_protegidas_3Data(lyr_PNEareas_silvestres_protegidas_3.get('title'), function (error, response) {
    var features_PNEareas_silvestres_protegidas_3;
    try {
        if (typeof response === "object" && !response.nodeType) {
            // Case JSONP/GeoJSON
            features_PNEareas_silvestres_protegidas_3 = format_PNEareas_silvestres_protegidas_3.readFeatures(response);
        } else {
            // Case XML string o DOM
            var parser = new DOMParser();
            var xmlDoc = (typeof response === "string")
                ? parser.parseFromString(response, "text/xml")
                : response;

            // Find GML version from tags
            var gmlFormat;
            if (xmlDoc.getElementsByTagName("gml:featureMember").length > 0) {
                // GML2
                gmlFormat = new ol.format.GML2();
            } else if (xmlDoc.getElementsByTagName("gml:featureMembers").length > 0 ||
                    xmlDoc.getElementsByTagName("gml:FeatureCollection").length > 0) {
                // GML3
                gmlFormat = new ol.format.GML3();
            } else {
                // Fallback generico
                gmlFormat = new ol.format.WFS();
            }

            features_PNEareas_silvestres_protegidas_3 = gmlFormat.readFeatures(xmlDoc, {
                dataProjection: 'EPSG:3857',
                featureProjection: map.getView().getProjection()
            });
        }

        if (features_PNEareas_silvestres_protegidas_3 && features_PNEareas_silvestres_protegidas_3.length > 0) {
            jsonSource_PNEareas_silvestres_protegidas_3.addFeatures(features_PNEareas_silvestres_protegidas_3);
        } else {
            lyr_PNEareas_silvestres_protegidas_3.set('title', '<i class="fa-regular fa-triangle-exclamation" title="Parsing Error"></i> ' + lyr_PNEareas_silvestres_protegidas_3.get('title'));
            console.warn("No features loaded for PNEareas_silvestres_protegidas_3");
        }
    } catch (e) {
        console.error("Error parsing WFS for PNEareas_silvestres_protegidas_3:", e);
    }
});
var format_Cortado_4 = new ol.format.GeoJSON();
var features_Cortado_4 = format_Cortado_4.readFeatures(json_Cortado_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cortado_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cortado_4.addFeatures(features_Cortado_4);
var lyr_Cortado_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cortado_4, 
                style: style_Cortado_4,
                popuplayertitle: 'Cortado',
                interactive: true,
                title: '<img src="styles/legend/Cortado_4.png" /> Cortado'
            });
var format_Cortado_5 = new ol.format.GeoJSON();
var features_Cortado_5 = format_Cortado_5.readFeatures(json_Cortado_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cortado_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cortado_5.addFeatures(features_Cortado_5);
var lyr_Cortado_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cortado_5, 
                style: style_Cortado_5,
                popuplayertitle: 'Cortado',
                interactive: true,
    title: 'Cortado<br />\
    <img src="styles/legend/Cortado_5_0.png" /> Monumento Nacional<br />\
    <img src="styles/legend/Cortado_5_1.png" /> Monumento Natural<br />\
    <img src="styles/legend/Cortado_5_2.png" /> Parque Nacional<br />\
    <img src="styles/legend/Cortado_5_3.png" /> Refugio Nacional de Vida Silvestre<br />\
    <img src="styles/legend/Cortado_5_4.png" /> Reserva Biologica<br />\
    <img src="styles/legend/Cortado_5_5.png" /> Reserva Forestal<br />\
    <img src="styles/legend/Cortado_5_6.png" /> Zona Protectora<br />\
    <img src="styles/legend/Cortado_5_7.png" /> <br />' });

lyr_DarkMatternolabelsretina_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_PNEareas_conservacion_2.setVisible(true);lyr_PNEareas_silvestres_protegidas_3.setVisible(true);lyr_Cortado_4.setVisible(true);lyr_Cortado_5.setVisible(true);
var layersList = [lyr_DarkMatternolabelsretina_0,lyr_OSMStandard_1,lyr_PNEareas_conservacion_2,lyr_PNEareas_silvestres_protegidas_3,lyr_Cortado_4,lyr_Cortado_5];
lyr_PNEareas_conservacion_2.set('fieldAliases', {'objectid': 'objectid', 'codigo_ac': 'codigo_ac', 'nombre_ac': 'nombre_ac', 'siglas_ac': 'siglas_ac', 'regmplan': 'regmplan', 'decreto': 'decreto', 'area_ha': 'area_ha', 'shape_leng': 'shape_leng', 'shape_area': 'shape_area', });
lyr_PNEareas_silvestres_protegidas_3.set('fieldAliases', {'codigo': 'codigo', 'nombre_asp': 'nombre_asp', 'cat_manejo': 'cat_manejo', 'estatus': 'estatus', 'siglas_cat': 'siglas_cat', 'nombre_ac': 'nombre_ac', 'siglas_ac': 'siglas_ac', 'descripcio': 'descripcio', 'a_creacion': 'a_creacion', 'n_creacion': 'n_creacion', 'version': 'version', 'area_hecta': 'area_hecta', 'area_km2': 'area_km2', });
lyr_Cortado_4.set('fieldAliases', {'objectid': 'objectid', 'codigo_ac': 'codigo_ac', 'nombre_ac': 'nombre_ac', 'siglas_ac': 'siglas_ac', 'regmplan': 'regmplan', 'decreto': 'decreto', 'area_ha': 'area_ha', 'shape_leng': 'shape_leng', 'shape_area': 'shape_area', });
lyr_Cortado_5.set('fieldAliases', {'fid': 'fid', 'codigo': 'codigo', 'nombre_asp': 'nombre_asp', 'cat_manejo': 'cat_manejo', 'estatus': 'estatus', 'siglas_cat': 'siglas_cat', 'nombre_ac': 'nombre_ac', 'siglas_ac': 'siglas_ac', 'descripcio': 'descripcio', 'a_creacion': 'a_creacion', 'n_creacion': 'n_creacion', 'version': 'version', 'area_hecta': 'area_hecta', 'area_km2': 'area_km2', });
lyr_PNEareas_conservacion_2.set('fieldImages', {'objectid': '', 'codigo_ac': '', 'nombre_ac': '', 'siglas_ac': '', 'regmplan': '', 'decreto': '', 'area_ha': '', 'shape_leng': '', 'shape_area': '', });
lyr_PNEareas_silvestres_protegidas_3.set('fieldImages', {'codigo': '', 'nombre_asp': '', 'cat_manejo': '', 'estatus': '', 'siglas_cat': '', 'nombre_ac': '', 'siglas_ac': '', 'descripcio': '', 'a_creacion': '', 'n_creacion': '', 'version': '', 'area_hecta': '', 'area_km2': '', });
lyr_Cortado_4.set('fieldImages', {'objectid': 'Range', 'codigo_ac': 'TextEdit', 'nombre_ac': 'TextEdit', 'siglas_ac': 'TextEdit', 'regmplan': 'TextEdit', 'decreto': 'TextEdit', 'area_ha': 'TextEdit', 'shape_leng': 'TextEdit', 'shape_area': 'TextEdit', });
lyr_Cortado_5.set('fieldImages', {'fid': 'TextEdit', 'codigo': 'TextEdit', 'nombre_asp': 'TextEdit', 'cat_manejo': 'TextEdit', 'estatus': 'TextEdit', 'siglas_cat': 'TextEdit', 'nombre_ac': 'TextEdit', 'siglas_ac': 'TextEdit', 'descripcio': 'TextEdit', 'a_creacion': 'TextEdit', 'n_creacion': 'TextEdit', 'version': 'TextEdit', 'area_hecta': 'TextEdit', 'area_km2': 'TextEdit', });
lyr_PNEareas_conservacion_2.set('fieldLabels', {'objectid': 'no label', 'codigo_ac': 'no label', 'nombre_ac': 'no label', 'siglas_ac': 'no label', 'regmplan': 'no label', 'decreto': 'no label', 'area_ha': 'no label', 'shape_leng': 'no label', 'shape_area': 'no label', });
lyr_PNEareas_silvestres_protegidas_3.set('fieldLabels', {'codigo': 'no label', 'nombre_asp': 'no label', 'cat_manejo': 'no label', 'estatus': 'no label', 'siglas_cat': 'no label', 'nombre_ac': 'no label', 'siglas_ac': 'no label', 'descripcio': 'no label', 'a_creacion': 'no label', 'n_creacion': 'no label', 'version': 'no label', 'area_hecta': 'no label', 'area_km2': 'no label', });
lyr_Cortado_4.set('fieldLabels', {'objectid': 'no label', 'codigo_ac': 'no label', 'nombre_ac': 'no label', 'siglas_ac': 'no label', 'regmplan': 'no label', 'decreto': 'no label', 'area_ha': 'no label', 'shape_leng': 'no label', 'shape_area': 'no label', });
lyr_Cortado_5.set('fieldLabels', {'fid': 'no label', 'codigo': 'no label', 'nombre_asp': 'no label', 'cat_manejo': 'no label', 'estatus': 'no label', 'siglas_cat': 'no label', 'nombre_ac': 'no label', 'siglas_ac': 'no label', 'descripcio': 'no label', 'a_creacion': 'no label', 'n_creacion': 'no label', 'version': 'no label', 'area_hecta': 'no label', 'area_km2': 'no label', });
lyr_Cortado_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});