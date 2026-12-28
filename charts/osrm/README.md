# osrm

Deploys [OSRM](https://github.com/Project-OSRM/osrm-backend), a routing engine that serves prebuilt OpenStreetMap data.

## Prerequisites

- A dataset built with the MLD pipeline of OSRM, available in `dataVolume`. The files must be readable by everyone.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/osrm -f values.yaml
```

## Configuration

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `ghcr.io/project-osrm/osrm-backend` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `containerPort` | integer | `5000` | Port the container listens to |
| `args` | list | `["osrm-routed", "--algorithm=mld", "--mmap=false", "/data/map.osrm"]` | Command run by the container. Options must be written as `--option=value`. `--mmap=true` maps the files instead of loading them in memory |
| `livenessEndpoint` | string | `/nearest/v1/driving/0,0` | HTTP path of the liveness probe. `osrm-routed` has no health endpoint |
| `dataMountPath` | string | `/data` | Path where `dataVolume` is mounted in the container |
| `dataSubPath` | string | `""` | Folder holding the `map.osrm.*` files of the dataset. Evaluated as a template |
| `dataVolume` | object | `{}` | Specification of the volume holding the data. Evaluated as a template |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `5000` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `env` | object | `{}` | Environment variables of the container |
| `resources` | object | `{}` | Resource requests and limits |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Examples

Serve a dataset stored on an NFS volume:

```yaml
dataVolume:
  nfs:
    server: nfs.example.com
    path: /data
    readOnly: true
dataSubPath: osrm/france
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/osrm -f values.yaml
```

To switch to a new dataset, change `dataSubPath`. The pods are updated progressively.

## Uninstallation

```bash
helm uninstall my-release
```
