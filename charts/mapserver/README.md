# mapserver

Deploys [MapServer](https://mapserver.org/), a platform for publishing spatial data and interactive mapping applications to the web. The configuration is mounted in `/etc/mapserver` and the data in `/mnt/data`, both read-only.

## Prerequisites

- A volume holding the MapServer configuration, set in `configVolume` or produced by `envsubstConfig`.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/mapserver -f values.yaml
```

## Configuration

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `camptocamp/mapserver` | Image repository |
| `image.tag` | number | `7.6` | Image tag |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `80` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `containerPort` | integer | `8080` | Port the container listens to. MapServer listens to `8080` when it does not run as root, `80` otherwise |
| `configVolume` | object | `{}` | Specification of the volume holding the configuration. Evaluated as a template |
| `envsubstConfig.enabled` | boolean | `false` | Runs `envsubst` on the configuration files before the server starts |
| `envsubstConfig.image.registry` | string | `docker.io` | Registry of the image running `envsubst` |
| `envsubstConfig.image.repository` | string | `kalisio/k8s-toolbox` | Repository of the image running `envsubst` |
| `envsubstConfig.image.tag` | string | `1.0.0` | Tag of the image running `envsubst` |
| `dataVolume` | object | `{}` | Specification of the volume holding the data. Evaluated as a template |
| `dataSubPath` | string | `""` | Path to mount within `dataVolume`. Evaluated as a template |
| `resources` | object | `{}` | Resource requests and limits |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 33}` | Security context of the pod |
| `image.pullPolicy` | string | - | Image pull policy |
| `envsubstConfig.sourceConfigMap` | string | - | ConfigMap holding the configuration templates. Required when `envsubstConfig` is enabled. Evaluated as a template |
| `envsubstConfig.targetVolume` | string | - | Volume receiving the result. Set it to `mapserver-config` when `envsubstConfig` is enabled |
| `envsubstConfig.env` | object | - | Variables substituted in the templates |
| `envsubstConfig.helperSuffix` | string | - | Suffix of the init container and of its source volume |
| `initContainers` | list | - | Additional init containers, as a list. Evaluated as a template |
| `extraVolumes` | list | - | Additional volumes. Evaluated as a template |
| `extraVolumeMounts` | list | - | Additional volume mounts of the container. Evaluated as a template |

## Examples

Serve a configuration stored in a ConfigMap:

```yaml
configVolume:
  configMap:
    name: mapserver-config
dataVolume:
  nfs:
    server: nfs.example.com
    path: /data
    readOnly: true
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/mapserver -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
