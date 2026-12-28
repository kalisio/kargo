# kano

Deploys [Kano](https://kalisio.github.io/kano/), a real-time 2D/3D geovisualizer.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the keys `app-secret`, `db-url`, `data-db-url`, `mapillary-token`, `cesium-token`, `redis-url`. See [secret references](../kargo/README.md#secret-references).
- An ingress controller matching `ingress.className`.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/kano -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.subdomain` | string | `""` | Subdomain used to compute the ingress host |
| `global.certIssuer` | string | `""` | cert-manager cluster issuer set on the ingress |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `kalisio/kano` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8081` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `ingress.enabled` | boolean | `true` | Creates the ingress |
| `ingress.className` | string | `nginx` | Ingress class |
| `distribution.enabled` | boolean | `true` | Enables the distribution of services between applications |
| `distribution.basePort` | integer | `10010` | First port of the distribution range |
| `distribution.highestPort` | integer | `10019` | End of the distribution range. The chart opens the ports below this value |
| `distribution.startDelay` | string | `20000` | Delay before starting the service discovery, in milliseconds |
| `distribution.heartbeatInterval` | string | `60000` | Interval between two publications of the services, in milliseconds |
| `distribution.redisUrl` | object | `{"secret": "", "key": ""}` | Redis connection string. Read from the key `redis-url` by default |
| `env.appSecret` | object | `{"secret": "", "key": ""}` | Application secret. Read from the key `app-secret` by default (`APP_SECRET`) |
| `env.appId` | string | `""` | Application id (`APP_ID`) |
| `env.dbUrl` | object | `{"secret": "", "key": ""}` | Connection string of the application database. Read from the key `db-url` by default (`DB_URL`) |
| `env.dataDbUrl` | object | `{"secret": "", "key": ""}` | Connection string of the database holding the data. Read from the key `data-db-url` by default (`DATA_DB_URL`) |
| `env.apiGatewayUrl` | string | `https://api.{{ .Values.global.subdomain }}` | URL of the API gateway (`API_GATEWAY_URL`) |
| `env.layersFilter` | string | `*` | Filter of the layers to load in the catalog (`LAYERS_FILTER`) |
| `env.mapillaryToken` | object | `{"secret": "", "key": ""}` | Mapillary token. Read from the key `mapillary-token` by default (`MAPILLARY_TOKEN`) |
| `env.cesiumToken` | object | `{"secret": "", "key": ""}` | Cesium token. Read from the key `cesium-token` by default (`CESIUM_TOKEN`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `resources` | object | `{}` | Resource requests and limits |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/kano -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
