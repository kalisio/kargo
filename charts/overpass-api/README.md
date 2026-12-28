# overpass-api

Deploys [Overpass API](https://github.com/wiktorn/Overpass-API), a read-only API over OpenStreetMap data. The database is stored in a PersistentVolumeClaim mounted in `/db`. The pod is given up to 48 hours to become ready.

## Prerequisites

- An ingress controller matching `ingress.className`, when the ingress is enabled.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install overpass-api oci://harbor.portal.kalisio.com/kalisio/helm/overpass-api -f values.yaml
```

The release must be named `overpass-api`: the names of the deployment, service and volume claim are fixed, whereas the ingress targets a service named after the release. Install the chart only once per namespace.

## Configuration

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `wiktorn/overpass-api` | Image repository |
| `image.tag` | string | `latest` | Image tag |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `service.port` | integer | `8080` | Port exposed by the service |
| `ingress.enabled` | boolean | `true` | Creates the ingress |
| `ingress.className` | string | `nginx` | Ingress class |
| `containerPort` | integer | `80` | Port the container listens to |
| `persistence.size` | string | `60Gi` | Size of the database claim |
| `persistence.storageClass` | string | `""` | Storage class of the database claim |
| `env.OVERPASS_MODE` | string | `init` | Initialization mode |
| `env.OVERPASS_PLANET_URL` | string | `""` | URL of the OpenStreetMap extract to import |
| `env.OVERPASS_DIFF_URL` | string | `""` | URL of the updates |
| `env.OVERPASS_UPDATE_SLEEP` | string | `3600` | Delay between two updates, in seconds |
| `env.OVERPASS_ALLOW_DUPLICATE_QUERIES` | string | `yes` | Allows duplicate queries |
| `resources` | object | `{}` | Resource requests and limits |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |
| `global.subdomain` | string | `""` | Subdomain used to compute the ingress host |
| `global.certIssuer` | string | `""` | cert-manager cluster issuer set on the ingress |

## Examples

Import an extract of OpenStreetMap:

```yaml
global:
  subdomain: example.com
persistence:
  size: 100Gi
env:
  OVERPASS_PLANET_URL: https://download.example.com/extract.osm.bz2
```

## Upgrade

```bash
helm upgrade overpass-api oci://harbor.portal.kalisio.com/kalisio/helm/overpass-api -f values.yaml
```

## Uninstallation

```bash
helm uninstall overpass-api
```

This also deletes the `overpass-api-db` claim that holds the database.
