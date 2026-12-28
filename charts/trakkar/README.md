# trakkar

Deploys the gateway of [Trakkar](https://github.com/kalisio/trakkar), the integration of Traccar into Kalisio Maps. The chart does not create any Kubernetes Service.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the key `redis-url`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/trakkar -f values.yaml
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
| `image.repository` | string | `kalisio/trakkar-gateway` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `containerPort` | integer | `3000` | Port the container listens to |
| `livenessEndpoint` | string | `/healthcheck` | HTTP path of the liveness probe |
| `dataSubPath` | string | `""` | Path to mount within `dataVolume`. Evaluated as a template |
| `dataVolume` | object | `{}` | Specification of the volume holding the data. Evaluated as a template |
| `distribution.enabled` | boolean | `true` | Enables the distribution of services between applications |
| `distribution.basePort` | integer | `10060` | First port of the distribution range |
| `distribution.highestPort` | integer | `10069` | End of the distribution range. The chart opens the ports below this value |
| `distribution.startDelay` | string | `20000` | Delay before starting the service discovery, in milliseconds |
| `distribution.redisUrl` | object | `{"secret": "", "key": ""}` | Redis connection string. Read from the key `redis-url` by default |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `resources` | object | `{}` | Resource requests and limits |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/trakkar -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
