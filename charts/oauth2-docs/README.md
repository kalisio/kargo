# oauth2-docs

Deploys a static documentation site protected by OAuth2 authentication. The image must serve the documentation through [OAuth2 Proxy](https://oauth2-proxy.github.io/oauth2-proxy/), listening on `containerPort`.

## Prerequisites

- An image holding the documentation and OAuth2 Proxy.
- A client registered in an OpenID Connect provider.
- A Secret named after `global.secret`, or after the release by default, with the keys `oauth2-proxy-client-secret`, `oauth2-proxy-cookie-secret`. See [secret references](../kargo/README.md#secret-references).
- An ingress controller matching `ingress.className`.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/oauth2-docs -f values.yaml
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
| `image.repository` | string | `""` | Repository of the documentation image. Required |
| `image.tag` | string | `""` | Image tag. Required |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `imagePullSecrets` | list | `[]` | Secrets used to pull the images from a private registry |
| `hostOverride` | string | `docs` | Prefix of the ingress host, used instead of the chart name |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `4180` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `ingress.enabled` | boolean | `true` | Creates the ingress |
| `ingress.className` | string | `nginx` | Ingress class |
| `ingress.annotations` | object | `{"nginx.ingress.kubernetes.io/proxy-buffer-size": "16k"}` | Annotations added to the ingress. Evaluated as a template |
| `containerPort` | integer | `4180` | Port the container listens to |
| `livenessEndpoint` | string | `/ping` | HTTP path of the liveness probe |
| `env.oauth2ProxyOidcIssuerUrl` | string | `""` | URL of the OpenID Connect issuer (`OAUTH2_PROXY_OIDC_ISSUER_URL`) |
| `env.oauth2ProxyClientId` | string | `""` | OAuth2 client id (`OAUTH2_PROXY_CLIENT_ID`) |
| `env.oauth2ProxyRedirectUrl` | string | `""` | OAuth2 redirect URL (`OAUTH2_PROXY_REDIRECT_URL`) |
| `env.oauth2ProxyAllowedRoles` | string | `""` | Roles allowed to access the documentation (`OAUTH2_PROXY_ALLOWED_ROLES`) |
| `env.oauth2ProxyClientSecret` | object | `{"secret": "", "key": ""}` | OAuth2 client secret. Read from the key `oauth2-proxy-client-secret` by default (`OAUTH2_PROXY_CLIENT_SECRET`) |
| `env.oauth2ProxyCookieSecret` | object | `{"secret": "", "key": ""}` | Secret used to encrypt the cookies. Read from the key `oauth2-proxy-cookie-secret` by default (`OAUTH2_PROXY_COOKIE_SECRET`) |
| `resources` | object | `{"requests": {"cpu": "25m", "memory": "64Mi"}, "limits": {"memory": "256Mi"}}` | Resource requests and limits |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Examples

Serve a private documentation at `docs.example.com`:

```yaml
global:
  subdomain: example.com
  secret: my-secret
image:
  repository: registry.example.com/my-docs
  tag: 1.0.0
env:
  oauth2ProxyOidcIssuerUrl: https://auth.example.com/realms/docs
  oauth2ProxyClientId: docs
  oauth2ProxyRedirectUrl: https://docs.example.com/oauth2/callback
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/oauth2-docs -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
