# chirpstack

Deploys [ChirpStack](https://www.chirpstack.io/), an open-source network server for LoRaWAN networks. The chart deploys:

- the ChirpStack network server, configured for the `eu868` and `in865` regions,
- the ChirpStack gateway bridge, configured for the `eu868` region,
- the ChirpStack REST API, optionally,
- [Mosquitto](https://mosquitto.org/), the MQTT broker used by ChirpStack.

The chart was written to display LoRaWAN data in [Kano](../kano/README.md). The [chirpstack-integration](../chirpstack-integration/README.md) chart writes the uplink events to MongoDB.

## Prerequisites

- A PostgreSQL database.
- A Redis server.
- A Secret named after `global.secret`, or after the release by default, with the key `chirpstack` holding the PostgreSQL password.
- A Keycloak server, when `keycloak.enabled` is `true`.
- An ingress controller matching `chirpstack.ingress.className`, when the ingress is enabled.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/chirpstack -f values.yaml
```

The names of the resources are fixed: install the chart only once per namespace.

The gateway bridge exposes a UDP service that is not managed by the ingress. Its exposure depends on the cloud provider and is set with `gateway_bridge`.

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `keycloak.auth.client_id` | string | `chirpstack` | Keycloak client id |
| `keycloak.auth.client_secret` | string | `""` | Keycloak client secret |
| `keycloak.registration_callback_url` | string | `""` | URL called when a user is registered |
| `keycloak.registration_enabled` | boolean | `true` | Creates the user in ChirpStack on the first login |
| `keycloak.enabled` | boolean | `false` | Enables the authentication through Keycloak |
| `keycloak.oidcIssuerUrl` | string | `""` | URL of the OpenID Connect issuer |
| `keycloak.logout_url_path` | string | `/protocol/openid-connect/logout` | Logout path, appended to the issuer URL |
| `keycloak.redirect_url_path` | string | `/auth/oidc/callback` | Redirect path, appended to the public URL |
| `global.certIssuer` | string | `""` | cert-manager cluster issuer set on the ingress |
| `global.subdomain` | string | `""` | Subdomain used to compute the ingress host |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `chirpstack.rest_api_enabled` | boolean | `true` | Deploys the REST API |
| `chirpstack.fetch_lorawan_device` | boolean | `false` | Imports the [LoRaWAN devices repository](https://github.com/brocaar/lorawan-devices) before the server starts |
| `chirpstack.networkserver_node_port` | boolean | `false` | Node port of the network server. When `false`, the service type is `ClusterIP` |
| `chirpstack.postgres.pg_host` | string | `postgres` | PostgreSQL host (`PG_HOST`) |
| `chirpstack.postgres.pg_user` | string | `chirpstack` | PostgreSQL user (`PG_USER`) |
| `chirpstack.postgres.pg_database` | string | `chirpstack` | PostgreSQL database (`PG_DATABASE`) |
| `chirpstack.postgres.pg_password` | object | `{"key": "chirpstack"}` | PostgreSQL password. Read from the key `chirpstack` by default (`PG_PASSWORD`) |
| `chirpstack.postgres.pg_port` | integer | `5432` | PostgreSQL port (`PG_PORT`) |
| `chirpstack.redis.auth.redis_host` | string | `""` | Redis host |
| `chirpstack.ingress.enabled` | boolean | `true` | Creates the ingress of the network server |
| `chirpstack.ingress.className` | string | `nginx` | Ingress class |
| `gateway_bridge.service_type` | string | `ClusterIP` | Service type of the gateway bridge |
| `gateway_bridge.bridge_station_node_port` | string | `null` | Node port of the gateway bridge |
| `mosquitto.service_type` | string | `ClusterIP` | Service type of Mosquitto |
| `mosquitto.node_port` | string | `null` | Node port of Mosquitto |
| `resources.mosquitto.requests.cpu` | string | `100m` | CPU request of Mosquitto |
| `resources.mosquitto.requests.memory` | string | `128Mi` | Memory request of Mosquitto |
| `resources.mosquitto.limits.cpu` | string | `150m` | CPU limit of Mosquitto |
| `resources.mosquitto.limits.memory` | string | `192Mi` | Memory limit of Mosquitto |
| `resources.rest_api.requests.cpu` | string | `100m` | CPU request of the REST API |
| `resources.rest_api.requests.memory` | string | `128Mi` | Memory request of the REST API |
| `resources.rest_api.limits.cpu` | string | `150m` | CPU limit of the REST API |
| `resources.rest_api.limits.memory` | string | `192Mi` | Memory limit of the REST API |
| `resources.gateway_bridge.requests.cpu` | string | `100m` | CPU request of the gateway bridge |
| `resources.gateway_bridge.requests.memory` | string | `128Mi` | Memory request of the gateway bridge |
| `resources.gateway_bridge.limits.cpu` | string | `150m` | CPU limit of the gateway bridge |
| `resources.gateway_bridge.limits.memory` | string | `192Mi` | Memory limit of the gateway bridge |
| `resources.networkserver.requests.cpu` | string | `100m` | CPU request of the network server |
| `resources.networkserver.requests.memory` | string | `128Mi` | Memory request of the network server |
| `resources.networkserver.limits.cpu` | string | `300m` | CPU limit of the network server |
| `resources.networkserver.limits.memory` | string | `398Mi` | Memory limit of the network server |
| `chirpstack.redis.auth.redis_password` | string | - | Redis password. No authentication is used when it is not set |

## Examples

Connect ChirpStack to PostgreSQL and Redis:

```yaml
global:
  subdomain: example.com
  secret: my-secret
chirpstack:
  postgres:
    pg_host: postgresql
    pg_password:
      key: chirpstack-db-password
  redis:
    auth:
      redis_host: redis
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/chirpstack -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
