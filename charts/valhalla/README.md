# valhalla

Deploys [Valhalla](https://github.com/valhalla/valhalla), a routing engine that serves prebuilt OpenStreetMap tiles.

## Prerequisites

- A `valhalla.json` file and a `valhalla_tiles.tar` tileset, available in `dataVolume`.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/valhalla -f values.yaml
```

## Configuration

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `ghcr.io/valhalla/valhalla` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `containerPort` | integer | `8002` | Port the container listens to |
| `args` | list | `["valhalla_service", "/custom_files/valhalla.json", "2"]` | Command run by the container. The last argument is the number of server threads |
| `livenessEndpoint` | string | `/status` | HTTP path of the liveness probe |
| `dataMountPath` | string | `/custom_files` | Path where `dataVolume` is mounted. It must match the paths written in `valhalla.json` |
| `dataSubPath` | string | `""` | Folder holding `valhalla.json` and `valhalla_tiles.tar`. Evaluated as a template |
| `dataVolume` | object | `{}` | Specification of the volume holding the data. Evaluated as a template |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8002` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `env` | object | `{}` | Environment variables of the container |
| `resources` | object | `{}` | Resource requests and limits |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Examples

Serve a tileset stored on an NFS volume:

```yaml
dataVolume:
  nfs:
    server: nfs.example.com
    path: /data
    readOnly: true
dataSubPath: valhalla/france
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/valhalla -f values.yaml
```

To switch to a new tileset, change `dataSubPath`. The pods are updated progressively.

## Uninstallation

```bash
helm uninstall my-release
```
