# tileservergl

Deploys [TileServer GL](https://github.com/maptiler/tileserver-gl), a server of vector and raster maps with GL styles. The configuration is mounted in `/data` and the tiles in `/mbtiles`, both read-only.

## Prerequisites

- A volume holding the TileServer GL configuration, set in `configVolume` or produced by `rcloneConfig`.
- A volume holding the tiles, set in `dataVolume`.
- An ingress controller matching `ingress.className`, when the ingress is enabled.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/tileservergl -f values.yaml
```

## Configuration

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `kalisio/tileserver-gl` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `80` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `ingress.enabled` | boolean | `false` | Creates the ingress |
| `containerPort` | integer | `8080` | Port the container listens to |
| `uvThreadPoolSize` | string | `""` | Size of the libuv thread pool |
| `configVolume` | object | `{}` | Specification of the volume holding the configuration. Evaluated as a template |
| `rcloneConfig.enabled` | boolean | `false` | Downloads and extracts an archive of the configuration before the server starts. `configVolume` is then ignored |
| `rcloneConfig.image.registry` | string | `docker.io` | Registry of the image running `rclone` |
| `rcloneConfig.image.repository` | string | `kalisio/k8s-toolbox` | Repository of the image running `rclone` |
| `rcloneConfig.image.tag` | string | `2.3.0` | Tag of the image running `rclone` |
| `dataSubPath` | string | `""` | Path to mount within `dataVolume`. Evaluated as a template |
| `dataVolume` | object | `{}` | Specification of the volume holding the data. Evaluated as a template |
| `extraVolumes` | object | `{}` | Additional volumes, as a list |
| `initContainers` | object | `{}` | Additional init containers, as a list. Evaluated as a template |
| `resources` | object | `{}` | Resource requests and limits |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |
| `image.pullPolicy` | string | - | Image pull policy |
| `rcloneConfig.sourceArchive` | string | - | Archive to download, as an rclone path. Required when `rcloneConfig` is enabled. Evaluated as a template |
| `rcloneConfig.targetVolume` | string | - | Volume receiving the configuration. Set it to `tileservergl-config` when `rcloneConfig` is enabled |
| `rcloneConfig.targetSubPath` | string | - | Path within the target volume. Required when `rcloneConfig` is enabled, `""` for the root. Evaluated as a template |
| `rcloneConfig.rcloneSecret` | string | - | Secret holding `rclone.conf`. Required when `rcloneConfig` is enabled. Evaluated as a template |

## Examples

Serve a configuration archived on an object storage:

```yaml
rcloneConfig:
  enabled: true
  sourceArchive: store:/tileservergl-config.tar
  targetVolume: tileservergl-config
  targetSubPath: ""
  rcloneSecret: rclone-config
dataVolume:
  nfs:
    server: nfs.example.com
    path: /data
    readOnly: true
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/tileservergl -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
