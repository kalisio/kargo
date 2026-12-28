# mapcache

Deploys [MapCache](https://mapserver.org/mapcache), a server that caches tiles to speed up access to WMS layers. The configuration is mounted read-only in `/etc/mapcache` and the cache in `/mnt/data`.

When `seedJob.enabled` is `true`, the chart also creates a suspended CronJob that seeds the cache and must be started manually.

## Prerequisites

- A volume holding `mapcache.xml`, set in `configVolume` or produced by `envsubstConfig`.
- A volume set in `dataVolume`, when `seedJob.enabled` is `true`.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/mapcache -f values.yaml
```

## Configuration

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `camptocamp/mapcache` | Image repository |
| `image.tag` | string | `1.10` | Image tag |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `80` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `containerPort` | integer | `8080` | Port the container listens to. MapCache listens to `8080` when it does not run as root, `80` otherwise |
| `seedJob.enabled` | boolean | `false` | Creates the seed CronJob |
| `configVolume` | object | `{}` | Specification of the volume holding the configuration. Evaluated as a template |
| `envsubstConfig.enabled` | boolean | `false` | Runs `envsubst` on the configuration files before the server starts |
| `envsubstConfig.image.registry` | string | `docker.io` | Registry of the image running `envsubst` |
| `envsubstConfig.image.repository` | string | `kalisio/k8s-toolbox` | Repository of the image running `envsubst` |
| `envsubstConfig.image.tag` | string | `1.0.0` | Tag of the image running `envsubst` |
| `rcloneLocalCache.enabled` | boolean | `false` | Downloads and extracts an archive of the cache before the server starts |
| `rcloneLocalCache.image.registry` | string | `docker.io` | Registry of the image running `rclone` |
| `rcloneLocalCache.image.repository` | string | `kalisio/k8s-toolbox` | Repository of the image running `rclone` |
| `rcloneLocalCache.image.tag` | string | `1.0.0` | Tag of the image running `rclone` |
| `dataVolume` | object | `{}` | Specification of the volume holding the data. Evaluated as a template |
| `dataSubPath` | string | `""` | Path to mount within `dataVolume`. Evaluated as a template |
| `resources` | object | `{}` | Resource requests and limits |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 33}` | Security context of the pod |
| `image.pullPolicy` | string | - | Image pull policy |
| `envsubstConfig.sourceConfigMap` | string | - | ConfigMap holding the configuration templates. Required when `envsubstConfig` is enabled. Evaluated as a template |
| `envsubstConfig.targetVolume` | string | - | Volume receiving the result. Set it to `mapcache-config` when `envsubstConfig` is enabled |
| `envsubstConfig.env` | object | - | Variables substituted in the templates |
| `envsubstConfig.helperSuffix` | string | - | Suffix of the init container and of its source volume |
| `seedJob.layers` | string | - | Space-separated list of layers to seed |
| `seedJob.minZoom` | integer | - | First zoom level to seed |
| `seedJob.maxZoom` | integer | - | Last zoom level to seed |
| `seedJob.numThreads` | integer | - | Number of threads of the seeder |
| `seedJob.forceSeed` | boolean | - | Seeds the tiles even if they already exist |
| `rcloneLocalCache.source` | string | - | Archive to download, as an rclone path. Required when `rcloneLocalCache` is enabled. Evaluated as a template |
| `localCacheSource` | string | - | Mounts the rclone configuration, and an `emptyDir` when `dataVolume` is empty. Set it when `rcloneLocalCache` is enabled |
| `rcloneSecret` | string | - | Secret holding `rclone.conf`. Required when `localCacheSource` is set. Evaluated as a template |
| `initContainers` | list | - | Additional init containers, as a list. Evaluated as a template |

## Examples

Serve a configuration stored in a ConfigMap and enable the seed job:

```yaml
configVolume:
  configMap:
    name: mapcache-config
dataVolume:
  nfs:
    server: nfs.example.com
    path: /data
seedJob:
  enabled: true
  layers: imagery hybrid
  minZoom: 0
  maxZoom: 8
  numThreads: 16
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/mapcache -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
