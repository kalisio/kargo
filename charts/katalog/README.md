# katalog

Deploys [Katalog](https://github.com/kalisio/service-ekosystem/tree/master/packages/service-katalog), a catalog service for KDK-based applications.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the key `redis-url`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/katalog -f values.yaml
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
| `image.repository` | string | `kalisio/katalog` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8187` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `distribution.enabled` | boolean | `true` | Enables the distribution of services between applications |
| `distribution.basePort` | integer | `10070` | First port of the distribution range |
| `distribution.highestPort` | integer | `10079` | End of the distribution range. The chart opens the ports below this value |
| `distribution.startDelay` | string | `20000` | Delay before starting the service discovery, in milliseconds |
| `distribution.redisUrl` | object | `{"secret": "", "key": ""}` | Redis connection string. Read from the key `redis-url` by default |
| `containerPort` | integer | `8187` | Port the container listens to |
| `livenessEndpoint` | string | `/api/healthcheck` | HTTP path of the liveness probe |
| `env.baseUrl` | string | `http://planet-katalog:8187` | Public URL of the API (`BASE_URL`) |
| `env.apiGatewayUrl` | string | `""` | URL of the gateway from which all the layer URLs derive. When empty, the URLs are based on the subdomain (`API_GATEWAY_URL`) |
| `env.layersFilter` | string | `*` | Filter of the layers to load (`LAYERS_FILTER`) |
| `env.k2Url` | string | `""` | Overrides the K2 endpoint (`K2_URL`) |
| `env.s3Url` | string | `""` | Overrides the S3 endpoint (`S3_URL`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `additionalConfig` | object | `{}` | Additional configuration files, see [common values](../kargo/README.md#common-values) |
| `resources` | object | `{}` | Resource requests and limits |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/katalog -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
