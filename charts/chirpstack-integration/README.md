# chirpstack-integration

Deploys the [ChirpStack MongoDB integration](https://github.com/kalisio/chirpstack-mongodb-integration), a service that transforms the uplink events of a [ChirpStack](../chirpstack/README.md) server to GeoJSON and writes them to MongoDB. The configuration, including the credentials, is stored in the `<release>-config` Secret created by the chart.

## Prerequisites

- A ChirpStack server, for example deployed with the [chirpstack](../chirpstack/README.md) chart, and an API token.
- The Redis server used by ChirpStack.
- A MongoDB database.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/chirpstack-integration -f values.yaml
```

The names of the resources are fixed: install the chart only once per namespace.

## Configuration

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `config.redisHost` | string | `""` | Redis host |
| `config.redisPassword` | string | `""` | Redis password |
| `config.mongoUrl` | string | `""` | MongoDB connection string |
| `config.gRPCServer` | string | `""` | Address of the ChirpStack gRPC server. Defaults to `chirpstack:8080` |
| `config.apiToken` | string | `""` | ChirpStack API token |
| `image.registry` | string | `harbor.portal.kalisio.com` | Image registry |
| `image.repository` | string | `kalisio/chirpstack-mongodb-integration` | Image repository |
| `image.tag` | string | `latest` | Image tag |
| `image.pullSecret` | string | `""` | Secret used to pull the image from a private registry |
| `resources` | object | `{"requests": {"cpu": "100m", "memory": "128Mi"}, "limits": {"cpu": "300m", "memory": "398Mi"}}` | Resource requests and limits |
| `config.redisPort` | integer | - | Redis port. Defaults to `6379` |
| `config.disableWrite` | boolean | - | Disables the writes. Defaults to `false` |
| `config.cleanMongoDB` | boolean | - | Cleans the MongoDB database. Defaults to `false` |
| `config.logLevel` | string | - | Log level. Defaults to `debug` |
| `config.observationsTTL` | string | - | Time to live of the observations, in seconds. Defaults to `604800` |

## Examples

Write the uplink events to MongoDB:

```yaml
config:
  redisHost: redis
  mongoUrl: mongodb://mongodb:27017/geodata
  gRPCServer: chirpstack:8080
  apiToken: my-api-token
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/chirpstack-integration -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
