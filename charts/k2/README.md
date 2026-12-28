# k2

Deploys [K2](https://github.com/kalisio/k2), a server of 3D terrain tiles. The terrain data is mounted read-only in `/mbtiles`.

## Prerequisites

- A volume holding the terrain tiles, set in `dataVolume`.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/k2 -f values.yaml
```

## Configuration

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `kalisio/k2` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8080` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `resources` | object | `{}` | Resource requests and limits |
| `dataSubPath` | string | `""` | Path to mount within `dataVolume`. Evaluated as a template |
| `dataVolume` | object | `{}` | Specification of the volume holding the data. Evaluated as a template |
| `extraVolumes` | object | `{}` | Additional volumes, as a list |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |
| `extraVolumeMounts` | list | - | Additional volume mounts of the container. Evaluated as a template |

## Examples

Serve the terrain tiles of an NFS volume:

```yaml
dataVolume:
  nfs:
    server: nfs.example.com
    path: /data
    readOnly: true
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/k2 -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
