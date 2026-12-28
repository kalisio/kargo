# Charts

Kargo provides [Helm](https://helm.sh/) charts to deploy the services, applications and jobs of a geospatial platform on Kubernetes. They are published in the `oci://harbor.portal.kalisio.com/kalisio/helm` registry.

```bash
# Show the default values of a chart
helm show values oci://harbor.portal.kalisio.com/kalisio/helm/kano

# Install a chart
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/kano -f values.yaml
```

Most charts rely on the [kargo](./kargo.md) library, which defines their [common values](./kargo.md#common-values) and the way they read [secrets](./kargo.md#secret-references).

## Applications

| Chart | Description |
| --- | --- |
| [crisis](./crisis.md) | Crisis, the Kalisio crisis management application |
| [kano](./kano.md) | Kano, a real-time 2D/3D geovisualizer |
| [print](./print.md) | Kalisio `print` application |
| [weacast](./weacast.md) | Weacast API |

## Geospatial services

| Chart | Description |
| --- | --- |
| [geokatcher](./geokatcher.md) | Geokatcher, a geofencing service |
| [geokoder](./geokoder.md) | Geokoder, a geocoding and reverse geocoding service |
| [k2](./k2.md) | K2, a server of 3D terrain tiles |
| [kapture](./kapture.md) | Kapture, a service that captures snapshots of Kano |
| [katalog](./katalog.md) | Katalog, a catalog service for KDK-based applications |
| [kazarr](./kazarr.md) | Kazarr, a lightweight service that reads and transforms Zarr data |
| [kfs](./kfs.md) | KFS, the Kano Features Service |
| [kross](./kross.md) | Kross, a geometrical intersection service over multiple data providers |
| [mapcache](./mapcache.md) | MapCache, a server that caches tiles to speed up access to WMS layers |
| [mapserver](./mapserver.md) | MapServer, a platform for publishing spatial data and interactive mapping applications to the web |
| [maputnik](./maputnik.md) | Maputnik, a visual editor for the Mapbox Style Specification |
| [martin](./martin.md) | Martin, a tile server for PostGIS, MBTiles, PMTiles, COG and GeoParquet sources |
| [osrm](./osrm.md) | OSRM, a routing engine that serves prebuilt OpenStreetMap data |
| [overpass-api](./overpass-api.md) | Overpass API, a read-only API over OpenStreetMap data |
| [thredds](./thredds.md) | THREDDS Data Server (TDS), a web server that provides metadata and data access for scientific datasets |
| [tileservergl](./tileservergl.md) | TileServer GL, a server of vector and raster maps with GL styles |
| [trakkar](./trakkar.md) | Gateway of Trakkar, the integration of Traccar into Kalisio Maps |
| [valhalla](./valhalla.md) | Valhalla, a routing engine that serves prebuilt OpenStreetMap tiles |

## Platform services

| Chart | Description |
| --- | --- |
| [chirpstack](./chirpstack.md) | ChirpStack, a LoRaWAN network server |
| [chirpstack-integration](./chirpstack-integration.md) | Writes the uplink events of ChirpStack to MongoDB |
| [express-gateway](./express-gateway.md) | Express Gateway, a microservices API gateway built on Express.js |
| [filebrowser](./filebrowser.md) | File Browser, a web interface to manage the files of a volume |
| [kanboard](./kanboard.md) | Kanboard, a Kanban project management application |
| [knowledge-api](./knowledge-api.md) | API of Knowledge, a retrieval service (RAG) over the Kalisio code corpus |
| [knowledge-ingestion](./knowledge-ingestion.md) | Ingestion job of Knowledge |
| [mcp](./mcp.md) | MCP, a service that lets AI agents use services through the Model Context Protocol |
| [oauth2-docs](./oauth2-docs.md) | Static documentation site protected by OAuth2 authentication |
| [passbolt](./passbolt.md) | Passbolt, a password manager built for collaboration |

## Databases

| Chart | Description |
| --- | --- |
| [mariadb-operated](./mariadb-operated.md) | MariaDB database managed by the MariaDB operator |
| [mongodb-operated](./mongodb-operated.md) | MongoDB replica set managed by the MongoDB operator |
| [postgresql-operated](./postgresql-operated.md) | PostgreSQL or PostGIS cluster managed by the CloudNativePG (CNPG) operator, with optional S3 backups through the barman-cloud plugin |
| [mongo-express](./mongo-express.md) | Mongo-express, a web-based MongoDB administration interface |
| [redis-commander](./redis-commander.md) | Redis Commander, a Redis web management tool |

## Krawler jobs

| Chart | Description |
| --- | --- |
| [k-awc-metars](./k-awc-metars.md) | Downloads METAR data from the Aviation Weather Center |
| [k-awc-stations](./k-awc-stations.md) | Downloads the stations of the Aviation Weather Center |
| [k-awc-tafs](./k-awc-tafs.md) | Downloads TAF data from the Aviation Weather Center |
| [k-centipede](./k-centipede.md) | Collects the status of the antennas of the Centipede RTK network |
| [k-firms](./k-firms.md) | Downloads data from the Fire Information for Resource Management System (FIRMS) |
| [k-hubeau-hydro-observations](./k-hubeau-hydro-observations.md) | Downloads the hydrometric observations from the Hub'Eau French open data portal |
| [k-hubeau-hydro-stations](./k-hubeau-hydro-stations.md) | Downloads the hydrometric stations from the Hub'Eau French open data portal |
| [k-hubeau-piezo-observations](./k-hubeau-piezo-observations.md) | Downloads the piezometric observations from the Hub'Eau French open data portal |
| [k-hubeau-piezo-stations](./k-hubeau-piezo-stations.md) | Downloads the piezometric stations from the Hub'Eau French open data portal |
| [k-icos-observations](./k-icos-observations.md) | Downloads the atmospheric observations from the ICOS Carbon Portal |
| [k-icos-stations](./k-icos-stations.md) | Downloads the atmospheric stations from the ICOS Carbon Portal |
| [k-ineris-geodair-measurements](./k-ineris-geodair-measurements.md) | Downloads the air quality measurements from the GEOD'AIR API |
| [k-ineris-geodair-stations](./k-ineris-geodair-stations.md) | Downloads the air quality stations from the GEOD'AIR API |
| [k-ineris-prevair-analyses](./k-ineris-prevair-analyses.md) | Publishes the PREV'AIR air quality analyses as COG files on an object storage |
| [k-ineris-prevair-forecasts](./k-ineris-prevair-forecasts.md) | Publishes the PREV'AIR air quality forecasts as COG files on an object storage |
| [k-ineris-prevair-measurements](./k-ineris-prevair-measurements.md) | Publishes the GEOD'AIR measurements as GeoJSON files for PREV'AIR on an object storage |
| [k-metar](./k-metar.md) | Downloads METAR data from the Aviation Weather Center |
| [k-meteo-france](./k-meteo-france.md) | Downloads raw forecast data of the Météo-France ARPEGE and AROME models |
| [k-meteo-france-arome-france-loader](./k-meteo-france-arome-france-loader.md) | Downloads raw forecast data of the Météo-France AROME France model |
| [k-meteo-france-arpege-europe-loader](./k-meteo-france-arpege-europe-loader.md) | Downloads raw forecast data of the Météo-France ARPEGE Europe model |
| [k-meteo-france-arpege-world-loader](./k-meteo-france-arpege-world-loader.md) | Downloads raw forecast data of the Météo-France ARPEGE World model |
| [k-meteofrance-paquetobs-observations-1h](./k-meteofrance-paquetobs-observations-1h.md) | Downloads the hourly observations of the observation package from the Météo-France public API |
| [k-meteofrance-paquetobs-observations-6m](./k-meteofrance-paquetobs-observations-6m.md) | Downloads the 6-minute observations of the observation package from the Météo-France public API |
| [k-meteofrance-paquetobs-stations](./k-meteofrance-paquetobs-stations.md) | Downloads the stations of the observation package from the Météo-France public API |
| [k-meteoradar](./k-meteoradar.md) | Downloads public rainfall radar data from Météo-France |
| [k-openaq-locations](./k-openaq-locations.md) | Downloads air quality locations from OpenAQ |
| [k-openaq-measurements](./k-openaq-measurements.md) | Downloads air quality measurements from OpenAQ |
| [k-openradiation](./k-openradiation.md) | Downloads data from the OpenRadiation project |
| [k-rte-generation](./k-rte-generation.md) | Downloads generation data of the French electrical network operated by RTE |
| [k-rte-units](./k-rte-units.md) | Downloads the production units of the French electrical network operated by RTE |
| [k-taf](./k-taf.md) | Downloads TAF data from the Aviation Weather Center |
| [k-teleray](./k-teleray.md) | Downloads data from Teleray, the French gamma dose rate alert network |
| [k-vigicrues](./k-vigicrues.md) | Downloads data from Vigicrues, the French flood warning system |
| [k-weatherlink-observations](./k-weatherlink-observations.md) | Downloads environmental observations from the WeatherLink service |
| [k-weatherlink-stations](./k-weatherlink-stations.md) | Downloads the stations of the WeatherLink service |

## Weacast loaders

| Chart | Description |
| --- | --- |
| [weacast-arome-france-high-loader](./weacast-arome-france-high-loader.md) | Downloads the high resolution forecast data of the AROME France model |
| [weacast-arome-france-loader](./weacast-arome-france-loader.md) | Downloads the forecast data of the AROME France model |
| [weacast-arpege-europe-loader](./weacast-arpege-europe-loader.md) | Downloads the forecast data of the ARPEGE Europe model |
| [weacast-arpege-isobaric-europe-loader](./weacast-arpege-isobaric-europe-loader.md) | Downloads the isobaric forecast data of the ARPEGE Europe model |
| [weacast-arpege-isobaric-world-loader](./weacast-arpege-isobaric-world-loader.md) | Downloads the isobaric forecast data of the ARPEGE World model |
| [weacast-arpege-world-loader](./weacast-arpege-world-loader.md) | Downloads the forecast data of the ARPEGE World model |
| [weacast-gfs-isobaric-world-loader](./weacast-gfs-isobaric-world-loader.md) | Downloads the isobaric forecast data of the GFS World model |
| [weacast-gfs-world-loader](./weacast-gfs-world-loader.md) | Downloads the forecast data of the GFS World model |

## Library

| Chart | Description |
| --- | --- |
| [kargo](./kargo.md) | Templates shared by the charts |
