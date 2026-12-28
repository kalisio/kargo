# kanboard

Deploys [Kanboard](https://kanboard.org), a Kanban project management application.

## Prerequisites

- A database supported by Kanboard.
- An ingress controller matching `ingress.className`.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/kanboard -f values.yaml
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
| `image.repository` | string | `kanboard/kanboard` | Image repository |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8080` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `ingress.enabled` | boolean | `true` | Creates the ingress |
| `ingress.className` | string | `nginx` | Ingress class |
| `containerPort` | integer | `80` | Port the container listens to |
| `env.dbDriver` | string | `postgres` | Database driver (`DB_DRIVER`) |
| `env.dbUsername` | string | `""` | Database user (`DB_USERNAME`) |
| `env.dbPassword` | string | `""` | Database password (`DB_PASSWORD`) |
| `env.dbHostname` | string | `""` | Database host (`DB_HOSTNAME`) |
| `env.dbName` | string | `""` | Database name (`DB_NAME`) |
| `env.mailFrom` | string | `""` | Sender address (`MAIL_FROM`) |
| `env.mailSmtpHostname` | string | `""` | SMTP host (`MAIL_SMTP_HOSTNAME`) |
| `env.mailSmtpPort` | string | `""` | SMTP port (`MAIL_SMTP_PORT`) |
| `env.mailSmtpUsername` | string | `""` | SMTP user (`MAIL_SMTP_USERNAME`) |
| `env.mailSmtpPassword` | string | `""` | SMTP password (`MAIL_SMTP_PASSWORD`) |
| `env.mailSmtpEncryption` | string | `""` | SMTP encryption (`MAIL_SMTP_ENCRYPTION`) |
| `env.pluginInstaller` | boolean | `false` | Enables the plugin installer (`PLUGIN_INSTALLER`) |
| `resources` | object | `{}` | Resource requests and limits |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/kanboard -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
