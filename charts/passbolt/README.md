# passbolt

Deploys [Passbolt](https://www.passbolt.com), a password manager built for collaboration.

## Prerequisites

- A database supported by Passbolt.
- A Secret named after `global.secret`, or after the release by default, with the key `datasources-default-password`. See [secret references](../kargo/README.md#secret-references).
- An ingress controller matching `ingress.className`.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/passbolt -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.subdomain` | string | `""` | Subdomain used to compute the ingress host |
| `global.certIssuer` | string | `""` | cert-manager cluster issuer set on the ingress |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `passbolt/passbolt` | Image repository |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8080` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `ingress.enabled` | boolean | `true` | Creates the ingress |
| `ingress.className` | string | `nginx` | Ingress class |
| `containerPort` | integer | `8080` | Port the container listens to |
| `serverKeySecret` | string | `""` | Name of the Secret holding the server GPG keys, `serverkey.asc` and `serverkey_private.asc`. Evaluated as a template |
| `env.appFullBaseUrl` | string | `http://passbolt.{{ .Values.global.subdomain }}` | Public URL of the application (`APP_FULL_BASE_URL`) |
| `env.datasourcesDefaultHost` | string | `""` | Database host (`DATASOURCES_DEFAULT_HOST`) |
| `env.datasourcesDefaultDatabase` | string | `""` | Database name (`DATASOURCES_DEFAULT_DATABASE`) |
| `env.datasourcesDefaultUsername` | string | `""` | Database user (`DATASOURCES_DEFAULT_USERNAME`) |
| `env.datasourcesDefaultPassword` | object | `{"secret": "", "key": ""}` | Database password. Read from the key `datasources-default-password` by default (`DATASOURCES_DEFAULT_PASSWORD`) |
| `resources` | object | `{}` | Resource requests and limits |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/passbolt -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
