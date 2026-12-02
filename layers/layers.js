var wms_layers = [];

var format_Kota_Tangerang_Kelurahan_0 = new ol.format.GeoJSON();
var features_Kota_Tangerang_Kelurahan_0 = format_Kota_Tangerang_Kelurahan_0.readFeatures(json_Kota_Tangerang_Kelurahan_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kota_Tangerang_Kelurahan_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kota_Tangerang_Kelurahan_0.addFeatures(features_Kota_Tangerang_Kelurahan_0);
var lyr_Kota_Tangerang_Kelurahan_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kota_Tangerang_Kelurahan_0, 
                style: style_Kota_Tangerang_Kelurahan_0,
                popuplayertitle: 'Kota_Tangerang_Kelurahan',
                interactive: true,
                title: '<img src="styles/legend/Kota_Tangerang_Kelurahan_0.png" /> Kota_Tangerang_Kelurahan'
            });
var format_Data_Rumah_Sakit_1 = new ol.format.GeoJSON();
var features_Data_Rumah_Sakit_1 = format_Data_Rumah_Sakit_1.readFeatures(json_Data_Rumah_Sakit_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Data_Rumah_Sakit_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Data_Rumah_Sakit_1.addFeatures(features_Data_Rumah_Sakit_1);
var lyr_Data_Rumah_Sakit_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Data_Rumah_Sakit_1, 
                style: style_Data_Rumah_Sakit_1,
                popuplayertitle: 'Data_Rumah_Sakit',
                interactive: true,
                title: '<img src="styles/legend/Data_Rumah_Sakit_1.png" /> Data_Rumah_Sakit'
            });

lyr_Kota_Tangerang_Kelurahan_0.setVisible(true);lyr_Data_Rumah_Sakit_1.setVisible(true);
var layersList = [lyr_Kota_Tangerang_Kelurahan_0,lyr_Data_Rumah_Sakit_1];
lyr_Kota_Tangerang_Kelurahan_0.set('fieldAliases', {'qc_id': 'qc_id', 'objectid': 'objectid', 'kdprov': 'kdprov', 'prov': 'prov', 'kdkab': 'kdkab', 'kabupaten': 'kabupaten', 'kdkec': 'kdkec', 'kecamatan': 'kecamatan', 'kdkel': 'kdkel', 'kelurahan': 'kelurahan', 'igd.sde.ke': 'igd.sde.ke', 'st_area(sh': 'st_area(sh', 'st_length(': 'st_length(', });
lyr_Data_Rumah_Sakit_1.set('fieldAliases', {'qc_id': 'qc_id', 'no': 'no', 'nama rumah': 'nama rumah', 'lintang': 'lintang', 'bujur': 'bujur', 'jml hari r': 'jml hari r', 'jumlah tt': 'jumlah tt', 'bor (%)': 'bor (%)', 'jml pasien': 'jml pasien', 'jml lama d': 'jml lama d', 'los': 'los', 'toi': 'toi', 'jml total': 'jml total', 'gdr': 'gdr', 'jml kemati': 'jml kemati', 'ndr': 'ndr', 'link foto': 'link foto', });
lyr_Kota_Tangerang_Kelurahan_0.set('fieldImages', {'qc_id': '', 'objectid': '', 'kdprov': '', 'prov': '', 'kdkab': '', 'kabupaten': '', 'kdkec': '', 'kecamatan': '', 'kdkel': '', 'kelurahan': '', 'igd.sde.ke': '', 'st_area(sh': '', 'st_length(': '', });
lyr_Data_Rumah_Sakit_1.set('fieldImages', {'qc_id': '', 'no': '', 'nama rumah': '', 'lintang': '', 'bujur': '', 'jml hari r': '', 'jumlah tt': '', 'bor (%)': '', 'jml pasien': '', 'jml lama d': '', 'los': '', 'toi': '', 'jml total': '', 'gdr': '', 'jml kemati': '', 'ndr': '', 'link foto': '', });
lyr_Kota_Tangerang_Kelurahan_0.set('fieldLabels', {'qc_id': 'no label', 'objectid': 'no label', 'kdprov': 'no label', 'prov': 'no label', 'kdkab': 'no label', 'kabupaten': 'no label', 'kdkec': 'no label', 'kecamatan': 'no label', 'kdkel': 'no label', 'kelurahan': 'no label', 'igd.sde.ke': 'no label', 'st_area(sh': 'no label', 'st_length(': 'no label', });
lyr_Data_Rumah_Sakit_1.set('fieldLabels', {'qc_id': 'no label', 'no': 'no label', 'nama rumah': 'no label', 'lintang': 'no label', 'bujur': 'no label', 'jml hari r': 'no label', 'jumlah tt': 'no label', 'bor (%)': 'no label', 'jml pasien': 'no label', 'jml lama d': 'no label', 'los': 'no label', 'toi': 'no label', 'jml total': 'no label', 'gdr': 'no label', 'jml kemati': 'no label', 'ndr': 'no label', 'link foto': 'no label', });
lyr_Data_Rumah_Sakit_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});