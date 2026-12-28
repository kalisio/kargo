# martin

Deploys [Martin](https://github.com/maplibre/martin), a tile server for PostGIS, MBTiles, PMTiles, COG and GeoParquet sources. The default image is a custom build with the DuckDB/GeoParquet backend. The official `ghcr.io/maplibre/martin` image is enough without GeoParquet sources.

## Prerequisites

- A ConfigMap holding the Martin configuration file, mounted through `extraVolumes` and `extraVolumeMounts`.
- An ingress controller matching `ingress.className`, when the ingress is enabled.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/martin -f values.yaml
```

## Configuration

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `kalisio/martin` | Image repository |
| `image.tag` | string | `2.0.0-beta.7-duckdb` | Image tag |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `containerPort` | integer | `3000` | Port the container listens to |
| `args` | list | `["--config", "/etc/martin/config.yaml"]` | Arguments passed to Martin. The configuration file comes from `extraVolumes` |
| `livenessEndpoint` | string | `/health` | HTTP path of the liveness probe |
| `dataMountPath` | string | `/mnt/data` | Path where `dataVolume` is mounted in the container |
| `dataSubPath` | string | `""` | Path to mount within `dataVolume`. Evaluated as a template |
| `dataVolume` | object | `{}` | Specification of the volume holding the local tile archives. Not needed with remote sources only. Evaluated as a template |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `3000` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `ingress.enabled` | boolean | `false` | Creates the ingress |
| `env` | object | `{}` | Environment variables, for example `awsAccessKeyId`. The S3 endpoint is not read from the environment: set it in the configuration file |
| `rawEnv` | object | `{}` | Environment variables whose name is used as is |
| `extraVolumes` | list | `[]` | Additional volumes, typically the ConfigMap holding the [configuration file](https://maplibre.org/martin/config-file/) |
| `extraVolumeMounts` | list | `[]` | Additional volume mounts of the container, as a list |
| `resources` | object | `{}` | Resource requests and limits |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `podSecurityContext` | object | `{}` | Security context of the pod |

## Examples

Mount the configuration file from a ConfigMap and read the S3 credentials from a Secret:

```yaml
global:
  secret: my-secret
env:
  awsAccessKeyId:
    key: s3-access-key
  awsSecretAccessKey:
    key: s3-secret-access-key
extraVolumes:
  - name: config
    configMap:
      name: martin-config
extraVolumeMounts:
  - name: config
    mountPath: /etc/martin
    readOnly: true
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/martin -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
