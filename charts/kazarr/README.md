# kazarr

Deploys [Kazarr](https://github.com/kalisio/kazarr), a lightweight service that reads and transforms Zarr data.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/kazarr -f values.yaml
```

## Configuration

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `kalisio/kazarr` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `containerPort` | integer | `8000` | Port the container listens to |
| `livenessEndpoint` | string | `/health` | HTTP path of the liveness probe |
| `distribution.enabled` | boolean | `false` | Enables the distribution of services between applications |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8080` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `resources` | object | `{}` | Resource requests and limits |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 57439}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/kazarr -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
