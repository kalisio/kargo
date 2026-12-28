# weacast

Deploys the [Weacast](https://github.com/weacast/weacast) API.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the keys `app-secret`, `db-url`, `data-db-url`, `redis-url`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/weacast -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `weacast/weacast-api` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8081` | Port exposed by the service |
| `distribution.enabled` | boolean | `true` | Enables the distribution of services between applications |
| `distribution.basePort` | integer | `10000` | First port of the distribution range |
| `distribution.highestPort` | integer | `10009` | End of the distribution range. The chart opens the ports below this value |
| `distribution.startDelay` | string | `30000` | Delay before starting the service discovery, in milliseconds |
| `distribution.heartbeatInterval` | string | `60000` | Interval between two publications of the services, in milliseconds |
| `distribution.redisUrl` | object | `{"secret": "", "key": ""}` | Redis connection string. Read from the key `redis-url` by default |
| `livenessEndpoint` | string | `api/healthcheck` | HTTP path of the liveness probe |
| `env.appSecret` | object | `{"secret": "", "key": ""}` | Application secret. Read from the key `app-secret` by default (`APP_SECRET`) |
| `env.dbUrl` | object | `{"secret": "", "key": ""}` | Connection string of the application database. Read from the key `db-url` by default (`DB_URL`) |
| `env.dataDbUrl` | object | `{"secret": "", "key": ""}` | Connection string of the database holding the data. Read from the key `data-db-url` by default (`DATA_DB_URL`) |
| `env.logLevel` | string | `""` | Log level of the frontend (`LOG_LEVEL`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `resources` | object | `{}` | Resource requests and limits |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/weacast -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
