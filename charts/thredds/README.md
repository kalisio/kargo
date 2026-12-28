# thredds

Deploys the [THREDDS Data Server](https://www.unidata.ucar.edu/software/tds/current/) (TDS), a web server that provides metadata and data access for scientific datasets.

The files of the configuration ConfigMaps go through `envsubst` before the server starts.

## Prerequisites

- A ConfigMap holding the THREDDS configuration, set in `configMapName`.
- A volume holding the data, set in `dataVolume`.
- An ingress controller matching `ingress.className`.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/thredds -f values.yaml
```

## Configuration

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.subdomain` | string | `""` | Subdomain used to compute the ingress host |
| `global.certIssuer` | string | `""` | cert-manager cluster issuer set on the ingress |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `unidata/thredds-docker` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8080` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `ingress.enabled` | boolean | `true` | Creates the ingress |
| `ingress.className` | string | `nginx` | Ingress class |
| `env.xmxSize` | string | `4G` | Maximum heap size of the JVM (`XMX_SIZE`) |
| `env.xmsSize` | string | `4G` | Initial heap size of the JVM (`XMS_SIZE`) |
| `tomcatConfigMapName` | string | `""` | ConfigMap holding the `web.xml` file of Tomcat |
| `configMapName` | string | `""` | ConfigMap holding the THREDDS configuration. Required |
| `envsubstConfigImage.registry` | string | `docker.io` | Registry of the image running `envsubst` |
| `envsubstConfigImage.repository` | string | `kalisio/k8s-toolbox` | Repository of the image running `envsubst` |
| `envsubstConfigImage.tag` | string | `2.0.0` | Tag of the image running `envsubst` |
| `dataVolume` | object | `{}` | Specification of the volume holding the data. Evaluated as a template |
| `publicDataSubPath` | string | `thredds_data/public` | Path to the public data within `dataVolume`. Evaluated as a template |
| `cacheDataSubPath` | string | `thredds_data/cache` | Path to the cache within `dataVolume`. Evaluated as a template |
| `resources` | object | `{}` | Resource requests and limits |
| `containerSecurityContext` | object | `{"runAsNonRoot": false}` | Security context of the main container. It overrides `podSecurityContext` |
| `strategy` | object | - | Update strategy of the deployment |
| `extraVolumes` | list | - | Additional volumes. Evaluated as a template |
| `extraVolumeMounts` | list | - | Additional volume mounts of the container. Evaluated as a template |

## Examples

Serve the data of an NFS volume:

```yaml
global:
  subdomain: example.com
configMapName: thredds-config
dataVolume:
  nfs:
    server: nfs.example.com
    path: /data
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/thredds -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
