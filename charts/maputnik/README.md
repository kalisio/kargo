# maputnik

Deploys [Maputnik](https://github.com/maputnik/editor), a visual editor for the Mapbox Style Specification.

## Prerequisites

- An ingress controller matching `ingress.className`.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/maputnik -f values.yaml
```

## Configuration

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.subdomain` | string | `""` | Subdomain used to compute the ingress host |
| `global.certIssuer` | string | `""` | cert-manager cluster issuer set on the ingress |
| `global.secret` | string | `null` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `kalisio/maputnik` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8888` | Port exposed by the service |
| `ingress.enabled` | boolean | `true` | Creates the ingress |
| `ingress.className` | string | `nginx` | Ingress class |
| `containerPort` | integer | `8888` | Port the container listens to |
| `resources` | object | `{}` | Resource requests and limits |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/maputnik -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
