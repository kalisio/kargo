# crisis

Deploys [Crisis](https://kalisio.github.io/crisis/), the Kalisio crisis management application.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the keys `app-secret`, `db-url`, `data-db-url`, `s3-access-key`, `s3-secret-access-key`, `vapid-public-key`, `vapid-private-key`, `google-mail-user`, `google-mail-password`, `google-mail-client-id`, `google-mail-private-key`, `mapillary-token`, `redis-url`. See [secret references](../kargo/README.md#secret-references).
- An ingress controller matching `ingress.className`.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/crisis -f values.yaml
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
| `image.repository` | string | `kalisio/crisis` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8081` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `ingress.enabled` | boolean | `true` | Creates the ingress |
| `ingress.className` | string | `nginx` | Ingress class |
| `distribution.enabled` | boolean | `true` | Enables the distribution of services between applications |
| `distribution.basePort` | integer | `10020` | First port of the distribution range |
| `distribution.highestPort` | integer | `10029` | End of the distribution range. The chart opens the ports below this value |
| `distribution.startDelay` | string | `10000` | Delay before starting the service discovery, in milliseconds |
| `distribution.redisUrl` | object | `{"secret": "", "key": ""}` | Redis connection string. Read from the key `redis-url` by default |
| `env.appSecret` | object | `{"secret": "", "key": ""}` | Application secret. Read from the key `app-secret` by default (`APP_SECRET`) |
| `env.appId` | string | `""` | Application id (`APP_ID`) |
| `env.dbUrl` | object | `{"secret": "", "key": ""}` | Connection string of the application database. Read from the key `db-url` by default (`DB_URL`) |
| `env.dataDbUrl` | object | `{"secret": "", "key": ""}` | Connection string of the database holding the data. Read from the key `data-db-url` by default (`DATA_DB_URL`) |
| `env.apiGatewayUrl` | string | `https://api.{{ .Values.global.subdomain }}` | URL of the API gateway (`API_GATEWAY_URL`) |
| `env.s3Endpoint` | string | `https://s3.gra.cloud.ovh.net` | S3 endpoint (`S3_ENDPOINT`) |
| `env.s3Region` | string | `gra` | S3 region (`S3_REGION`) |
| `env.s3Bucket` | string | `crisis-prod` | S3 bucket where the files are stored (`S3_BUCKET`) |
| `env.s3AccessKey` | object | `{"secret": "", "key": ""}` | S3 access key. Read from the key `s3-access-key` by default (`S3_ACCESS_KEY`) |
| `env.s3SecretAccessKey` | object | `{"secret": "", "key": ""}` | S3 secret access key. Read from the key `s3-secret-access-key` by default (`S3_SECRET_ACCESS_KEY`) |
| `env.vapidPublicKey` | object | `{"secret": "", "key": ""}` | VAPID public key, as a base64 encoded string. Read from the key `vapid-public-key` by default (`VAPID_PUBLIC_KEY`) |
| `env.vapidPrivateKey` | object | `{"secret": "", "key": ""}` | VAPID private key, as a base64 encoded string. Read from the key `vapid-private-key` by default (`VAPID_PRIVATE_KEY`) |
| `env.vapidSubject` | string | `""` | VAPID subject, as a URL or a `mailto:` address (`VAPID_SUBJECT`) |
| `env.googleMailUser` | object | `{"secret": "", "key": ""}` | Google mail user. Read from the key `google-mail-user` by default (`GOOGLE_MAIL_USER`) |
| `env.googleMailPassword` | object | `{"secret": "", "key": ""}` | Google mail password. Read from the key `google-mail-password` by default (`GOOGLE_MAIL_PASSWORD`) |
| `env.googleMailClientId` | object | `{"secret": "", "key": ""}` | Google client id. Read from the key `google-mail-client-id` by default (`GOOGLE_MAIL_CLIENT_ID`) |
| `env.googleMailPrivateKey` | object | `{"secret": "", "key": ""}` | Google private key. Read from the key `google-mail-private-key` by default (`GOOGLE_MAIL_PRIVATE_KEY`) |
| `env.mapillaryToken` | object | `{"secret": "", "key": ""}` | Mapillary token. Read from the key `mapillary-token` by default (`MAPILLARY_TOKEN`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/crisis -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
