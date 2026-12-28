# kapture

Deploys [Kapture](https://github.com/kalisio/kapture), a service that captures snapshots of Kano.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the key `app-jwt`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/kapture -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `kalisio/kapture` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `3000` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `containerPort` | integer | `3000` | Port the container listens to |
| `livenessEndpoint` | string | `/healthcheck` | HTTP path of the liveness probe |
| `env.bodyLimit` | string | `100kb` | Maximum size of the request body (`BODY_LIMIT`) |
| `env.appName` | string | `kano` | Name of the captured application (`APP_NAME`) |
| `env.appUrl` | string | `http://apps-kano:8081` | URL used by Kapture to reach the application (`APP_URL`) |
| `env.appJwt` | object | `{"secret": "", "key": ""}` | JWT used to authenticate to the application. Read from the key `app-jwt` by default (`APP_JWT`) |
| `resources` | object | `{}` | Resource requests and limits |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/kapture -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
