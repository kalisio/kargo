# mongo-express

Deploys [mongo-express](https://github.com/mongo-express/mongo-express), a web-based MongoDB administration interface.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the key `me-config-mongodb-url`. See [secret references](../kargo/README.md#secret-references).
- An ingress controller matching `ingress.className`.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/mongo-express -f values.yaml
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
| `image.repository` | string | `mongo-express` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8081` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `ingress.enabled` | boolean | `true` | Creates the ingress |
| `ingress.className` | string | `nginx` | Ingress class |
| `containerPort` | integer | `8081` | Port the container listens to |
| `env.meConfigMongodbUrl` | object | `{"secret": "", "key": ""}` | MongoDB connection string. Read from the key `me-config-mongodb-url` by default (`ME_CONFIG_MONGODB_URL`) |
| `env.meConfigMongodbEnableAdmin` | string | `true` | Enables administrator access (`ME_CONFIG_MONGODB_ENABLE_ADMIN`) |
| `env.meConfigBasicauth` | string | `false` | Enables basic authentication (`ME_CONFIG_BASICAUTH`) |
| `resources` | object | `{}` | Resource requests and limits |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/mongo-express -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
