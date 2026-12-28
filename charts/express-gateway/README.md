# express-gateway

Deploys [Express Gateway](https://www.express-gateway.io), a microservices API gateway built on Express.js.

## Prerequisites

- A ConfigMap named `<fullname>-config`, or processed by `envsubstConfig`, with the files `gateway.config.yml`, `system.config.yml` and `consumers.config.js`. The full name is `<release>-express-gateway`, or the release name when it contains `express-gateway`.
- An ingress controller matching `ingress.className`.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/express-gateway -f values.yaml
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
| `image.repository` | string | `kalisio/express-gateway` | Image repository |
| `image.tag` | string | `1.16.9` | Image tag |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8080` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `ingress.enabled` | boolean | `true` | Creates the ingress |
| `ingress.className` | string | `nginx` | Ingress class |
| `envsubstConfig.enabled` | boolean | `false` | Runs `envsubst` on the configuration files before the server starts |
| `envsubstConfig.image.registry` | string | `docker.io` | Registry of the image running `envsubst` |
| `envsubstConfig.image.repository` | string | `kalisio/k8s-toolbox` | Repository of the image running `envsubst` |
| `envsubstConfig.image.tag` | string | `1.0.0` | Tag of the image running `envsubst` |
| `resources` | object | `{}` | Resource requests and limits |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |
| `envsubstConfig.sourceConfigMap` | string | - | ConfigMap holding the configuration templates. Required when `envsubstConfig` is enabled. Evaluated as a template |
| `envsubstConfig.targetVolume` | string | - | Volume receiving the result. Set it to `express-gateway-config` when `envsubstConfig` is enabled |
| `envsubstConfig.env` | object | - | Variables substituted in the templates |
| `envsubstConfig.helperSuffix` | string | - | Suffix of the init container and of its source volume |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/express-gateway -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
