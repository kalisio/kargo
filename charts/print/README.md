# print

Deploys the Kalisio `print` application.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the keys `app-secret`, `db-url`, `keycloak-client-secret`. See [secret references](../kargo/README.md#secret-references).
- An ingress controller matching `ingress.className`.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/print -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.subdomain` | string | `""` | Subdomain used to compute the ingress host |
| `global.certIssuer` | string | `""` | cert-manager cluster issuer set on the ingress |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `kalisio/print` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8081` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `ingress.enabled` | boolean | `true` | Creates the ingress |
| `ingress.className` | string | `nginx` | Ingress class |
| `distribution.enabled` | boolean | `false` | Enables the distribution of services between applications |
| `resources` | object | `{}` | Resource requests and limits |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |
| `env.appSecret` | object | `{"secret": "", "key": ""}` | Application secret. Read from the key `app-secret` by default (`APP_SECRET`) |
| `env.dbUrl` | object | `{"secret": "", "key": ""}` | Connection string of the application database. Read from the key `db-url` by default (`DB_URL`) |
| `env.keycloakClientId` | string | `""` | Keycloak client id (`KEYCLOAK_CLIENT_ID`) |
| `env.keycloakClientSecret` | object | `{"secret": "", "key": ""}` | Keycloak client secret. Read from the key `keycloak-client-secret` by default (`KEYCLOAK_CLIENT_SECRET`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/print -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
