# Wiremap <!-- omit in toc -->

<p align="center">
	<img alt="Wiremap logo" src="./doc/assets/images/logo.png" />
</p>
<p align="center"><strong>🛰️ A sophisticated network mapper and analyser</strong></p>

## Table of Contents <!-- omit in toc -->

- [1. System architecture](#1-system-architecture)
- [2. Tech stack](#2-tech-stack)
	- [2.1. Frontend](#21-frontend)
	- [2.2. Backend](#22-backend)
		- [2.2.1. Decoder Microservice](#221-decoder-microservice)
		- [2.2.2. Recorder microservice](#222-recorder-microservice)
		- [2.2.3. API gateway](#223-api-gateway)
		- [2.2.4. Keycloak](#224-keycloak)
- [3. Getting started](#3-getting-started)
	- [3.1. Prerequisites](#31-prerequisites)
	- [3.2. Running the project for development](#32-running-the-project-for-development)
- [4. Wiremap inner workings](#4-wiremap-inner-workings)
	- [4.1. GraphQL federation diagram](#41-graphql-federation-diagram)
		- [4.1.1. `decoder` GraphQL diagram](#411-decoder-graphql-diagram)
		- [4.1.2. `recorder` GraphQL diagram](#412-recorder-graphql-diagram)
	- [4.2. Client authentication flow](#42-client-authentication-flow)
	- [4.3. Client file upload through the API Gateway](#43-client-file-upload-through-the-api-gateway)
	- [4.4. PCAP file decoding, scanning and indexing](#44-pcap-file-decoding-scanning-and-indexing)
- [5. Directory structure](#5-directory-structure)
- [6. Additional tools](#6-additional-tools)

## 1. System architecture

<p align="center">
	<img alt="Wiremap system architecture" src="./doc/diagrams/system-architecture.png" />
</p>

## 2. Tech stack

The project is divided into two parts: the frontend and the backend. The frontend is a [Next.js](https://nextjs.org/) application written in [TypeScript](https://www.typescriptlang.org/) and the backend is a set of microservices written in [Go](https://golang.org/). The communication between the frontend and the backend is done through a [GraphQL Federation](https://www.apollographql.com/docs/federation/) gateway, which provides a single API endpoint for all clients. This approach simplifies the communication between clients and services and makes it easier to scale the system horizontally as needed. The authentication is done through [Keycloak](https://www.keycloak.org/), an open-source identity and access management solution.

### 2.1. Frontend

In the frontend, we use [React](https://reactjs.org/) with [TypeScript](https://www.typescriptlang.org/) and [Chakra UI](https://chakra-ui.com/) to build a modern and responsive user interface. The communication with the backend is done through [Apollo Client](https://www.apollographql.com/docs/react/), which provides a simple and powerful way to query the data. To cache the data, we use [Stale While Revalidate](https://swr.vercel.app/), which provides a great user experience by showing the cached data while fetching the latest data from the server.

- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Next.js](https://nextjs.org/)
- [Chakra UI](https://chakra-ui.com/)
- [Apollo Client](https://www.apollographql.com/docs/react/)
- [Stale While Revalidate](https://swr.vercel.app/)

### 2.2. Backend

The backend has a microservice architecture, with two services:

1. `decoder`, view the [README](./decoder/README.md)
2. `recorder`, view the [README](./recorder/README.md)

Our project is a set of services that are written entirely in [Go](https://golang.org/). The communication between clients and services is done through a [GraphQL Federation](https://www.apollographql.com/docs/federation/) gateway, which provides a single API endpoint for all clients. This approach simplifies the communication between clients and services and makes it easier to scale the system horizontally as needed.

To create the federation, we use Apollo's [Rover CLI](https://www.apollographql.com/docs/rover/) to build a [supergraph](https://www.apollographql.com/supergraph/). This supergraph is self-hosted using [Apollo Router](ttps://www.apollographql.com/docs/router/), which allows us to easily scale the services horizontally by adding more replicas, as well as add new services without having to change the clients. It also masks the internal architecture of the services from the clients, providing an extra layer of security.

To ensure secure authentication and authorization of our users, we use [Keycloak](https://www.keycloak.org/) - an open source Identity and Access Management solution. The authentication is done using [OpenID Connect](https://openid.net/connect/), which provides a secure and easy-to-use authentication mechanism. The authorization is done using [Keycloak's Authorization Services](https://www.keycloak.org/docs/latest/authorization_services/), which provide fine-grained access control to our services.

By using these technologies, we have created a scalable, secure and maintainable architecture for our project. We hope that this documentation will help you understand our project better.

In addition, all the GraphQL queries follows [relay.dev Cursor Connections Specification](https://relay.dev/graphql/connections.htm) to provide a standardized way to paginate through the data.

#### 2.2.1. Decoder Microservice

Decodes PCAP files and stores the extracted packets into ElasticSearch. It also provides a GraphQL API to query the data.

Tech stack:

- [Go](https://golang.org/)
- [ElasticSearch](https://www.elastic.co/) + [Kibana](https://www.elastic.co/kibana)
- [gqlgen](https://gqlgen.com/)
- [gopacket](https://github.com/google/gopacket)
- [gRPC](https://grpc.io/)

#### 2.2.2. Recorder microservice

Keeps track of the scanned PCAP files and the hosts that were found during the scan. It also provides a GraphQL API to query the data.
  
Tech stack:

- [Go](https://golang.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [gqlgen](https://gqlgen.com/)
- [Ent](https://entgo.io/)
- [gRPC](https://grpc.io/)

#### 2.2.3. API gateway

The API gateway is a [GraphQL Federation](https://www.apollographql.com/docs/federation/) gateway that provides a single API endpoint for all the clients. The router is self-hosted using [Apollo Router](https://www.apollographql.com/docs/router/) which provides a precompiled Rust binary that runs as a standalone server. It includes a built-in [OpenTelemetry](https://opentelemetry.io/) collector that can be used to collect metrics and traces from the services and also [Apollo Studio Explorer](https://www.apollographql.com/docs/studio/explorer/) which provides a web interface to explore and query the supergraph.

#### 2.2.4. Keycloak

While traditional JWT tokens can provide a simple and lightweight way to handle user authentication and authorization, they can be difficult to manage and secure at scale. Keycloak provides a centralized and scalable solution that simplifies user management and enables fine-grained access control across our services (see [Keycloak documentation](https://www.keycloak.org/documentation.html)).

With Keycloak, we can easily set up and manage user accounts, groups, and roles, and define policies for user authentication and authorization. Keycloak also supports various authentication mechanisms, including username/password, social logins, and multi-factor authentication, making it easier to implement secure and user-friendly authentication in our services.

Another advantage of Keycloak is that it supports OAuth 2.0 and OpenID Connect protocols, which are widely used in modern web applications and provide additional security features like token revocation and refresh tokens. Keycloak also provides integration with external identity providers like Google, Facebook, and GitHub (see [Server Administration Guide](https://www.keycloak.org/docs/latest/server_admin/index.html)), making it easier to implement single sign-on (SSO) across our services.

In summary, Keycloak provides a comprehensive and secure solution for user authentication and authorization, with features like centralized user management, fine-grained access control, and support for modern authentication protocols. These features make it easier to implement secure and scalable authentication in our services, which is why we chose to use Keycloak in our project.

## 3. Getting started

### 3.1. Prerequisites

The following tools are required to run the project:

- **Docker** version 17.06.0 or later (see [installation instructions](https://docs.docker.com/get-docker/))
- **Docker Compose** version 1.29.0 or later (see [installation instructions](https://docs.docker.com/compose/install/))
- **Rover CLI** v0.13.0 or later (see [installation instructions](https://www.apollographql.com/docs/rover/getting-started/))
- **Go** version 1.18 or later (see [installation instructions](https://golang.org/doc/install))
- **Node.js** version 14 or later (see [installation instructions](https://nodejs.org/en/download/))
- **npm** version 7.24.0 or later (see [installation instructions](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)) or **yarn** version 1.22.0 or later (see [installation instructions](https://yarnpkg.com/getting-started/install))
- **make** version 3.81 or later (see [installation instructions](https://www.gnu.org/software/make/))

### 3.2. Running the project for development

To run the project, follow these steps:

**1 - Clone the repository:**

```bash
git clone git@github.com:lucadibello/Wiremap.git
cd Wiremap
```

**2 - Generate a self-signed certificate for gRPC communication:**

> If you are deploying to production, edit the `certificate.conf` file by setting the `IP.4` to the IP address of the machine **where the recorder service will be running**. Then, run the following command:

```bash
make generate-cert
```

This command will generate a self-signed certificate (extension `.pem`), a `.cert` file and a `.key` file. The `.cert` and `.key` files will be used by the `decoder` service to enable TLS communication with the `recorder` service. The `.pem` file will be used by the `recorder` service to enable TLS communication with the `decoder` service`.

**2 - Setup and start `decoder` microservice:**

Copy the `.env.example` file to `.env` and set the `MONGO_USERNAME` and `MONGO_PASSWORD` environment variables:

```bash
cp decoder/.env.example decoder/.env
vim decoder/.env
```

Start the required containers (ElasticSearch + Kibana + MongoDB):

```bash
cd decoder && docker-compose up -d && cd ..
```

Before starting the decoder service, both ElasticSearch and Kibana must be up and running. Kibana provides a graphical interface to explore data in ElasticSearch. During Kibana's first start, a setup link will appear in the logs to guide us through the setup process. Once Kibana is set up, we can configure the decoder service to use it. Example of unconfigured Kibana logs:

```log
kibana           | 
kibana           | 
kibana           | i Kibana has not been configured.
kibana           | 
kibana           | Go to http://0.0.0.0:5601/?code=450299 to get started.
kibana           | 
kibana           | 
```

**2.1 - Enter the elastic container and generate an enrollment token for Kibana:**

```bash
docker exec -it elasticsearch /bin/bash
./bin/elasticsearch-create-enrollment-token -s kibana
```

Paste this token in the configuration page.

Note: If Kibana requires a verification code, you can access it by running the following command:

```bash
docker exec -it kibana /bin/bash
./bin/kibana-verification-code
```

**2.2 - Reset `elastic` user password:**

```bash
docker exec -it elasticsearch /bin/bash
./bin/elasticsearch-reset-password --auto --silent --batch -u elastic
```

Use the new password to log in to Kibana (**default username is `elastic`**).

> Note: Keep this password in a safe place, as it will be used to configure the `decoder` service later.

**2.3 - Generate the GraphQL schema and start the service:**

```bash
cd decoder && make generate && cd ..
```

This command will download all the required dependencies and generate the GraphQL schema.

**2.4 - Generate JWT RSA key pair:**

```bash
cd decoder && make generate-jwt-keypair && cd ..
```

This command generates the required RSA-256 key pair for JWT token generation.

**2.5 - Configure the `decoder` service:**

Now, we need to configure the settings for the `decoder` service. Copy the `decoder/configs/config.example.yaml` file to `decoder/configs/config.yaml` and set the required fields:

```bash
cp decoder/configs/config.example.yaml decoder/configs/config.yaml
vim decoder/configs/config.yaml
```

**3 - Generate `recorder` microservice resolvers:**

```bash
cd recorder
make generate
cd ..
```

**3.1 - Startup `recorder` containers:**

We need to define the username and the password for PostgreSQL:

```bash
cp recorder/.env.example recorder/.env
vim recorder/.env
```

Now, we can start the required containers:

```bash
cd recorder && docker-compose up -d && cd ..
```

**3.2 - Configure the `recorder` service:**

```bash
cp recorder/configs/config.example.yaml recorder/configs/config.yaml
vim recorder/configs/config.yaml
```

**4 - Start Keycloak and import the realm:**

```bash
cd keycloak && docker-compose up -d && cd ..
```

**5 - Start the application:**

**5.1 - Start the `recorder` microservice**

```bash
cd recorder && make start && cd ..
```

**5.2 - Start the `decoder` microservice**

```bash
cd decoder && make start && cd ..
```

**5.3 - Build & Start `router` API gateway**

```bash
cd router && make build && make dev && cd ..
```

**5.4 - Start the `client` web application**

```bash
yarn install && yarn dev
```

## 4. Wiremap inner workings

In this section, we will describe the inner workings of *Wiremap*. We will start by describing how we integrated Keycloak with the client and microservices. Then, we will describe how we implemented the file upload process and, at last, will be described how a file scan is performed in *Wiremap*.

### 4.1. GraphQL federation diagram

This diagram shows the resulting GraphQL schema after the federation process:

![GraphQL federation diagram](./doc/diagrams/graphql-federation.png)

As we can see, the `decoder` and `recorder` services are federated to the `router` service. The `router` service is the only service exposed to the client. The `router` service is responsible for routing the requests to the correct service.

#### 4.1.1. `decoder` GraphQL diagram

This diagram shows the GraphQL schema of the `decoder` service:

![Decoder GraphQL diagram](./doc/diagrams/graphql-decoder.png)

#### 4.1.2. `recorder` GraphQL diagram

This diagram shows the GraphQL schema of the `recorder` service:

![Recorder GraphQL diagram](./doc/diagrams/graphql-recorder.png)

### 4.2. Client authentication flow

In *Wiremap*, the clients authenticates using [OpenID Connect](https://openid.net/connect/) protocol against `wiremap` realm in Keycloak.

In the following diagram, we can see the authentication flow of a client interacting with a microservice through the API Gateway:

![Authentication flow](./doc/diagrams/authentication-flow.png)

### 4.3. Client file upload through the API Gateway

To optimize file uploading in the decoder service, we use a two-step process inspired by Google and Amazon APIs. When a user wants to upload a file, they first send a request to the API Gateway with the file metadata. The API Gateway then returns a signed URL, which the user can use to upload the file directly to the decoder service. This approach has two main advantages:

- The API Gateway is not required to handle large files, as the user uploads the file directly to the decoder service.

- There is no need to store the file in the API Gateway or any other storage service since the file is uploaded directly to the decoder service where it will later be processed.

The following diagram shows the two-step process for uploading a file:

![File upload process](./doc/diagrams/upload-flow.png)

> Apollo published a [blog post](https://www.apollographql.com/blog/backend/file-uploads/file-upload-best-practices/) about the best practices for file uploading in GraphQL-based services.

### 4.4. PCAP file decoding, scanning and indexing

The following diagram provides an overview of the decoding, scanning, and indexing process of a PCAP file. Once the client uploads the file, it sends a `startScan` mutation to the decoder service, specifying the file ID that the user wants to scan. The router then dispatches this request to the decoder service, which begins the decoding process.

To ensure secure access, the decoder service validates the user session token, using the Keycloak [JWKs](https://auth0.com/docs/secure/tokens/json-web-tokens/json-web-key-sets) endpoint as part of its [OpenID Connect configuration endpoint](https://stackoverflow.com/questions/28658735/what-are-keycloaks-oauth2-openid-connect-endpoints). Once validated, the decoder service retrieves the file path from MongoDB and initiates the decoding process using the [gopacket](https://github.com/google/gopacket) library. During this process, the decoder service extracts all unique hosts and their packets, and records the scan by sending a gRPC `RecordScan` message to the recorder service. The recorder service then validates the user session token, stores the scan in PostgreSQL, and returns the scan ID to the decoder service.

Next, the decoder service records each host by sending a gRPC `RecordHost` message to the recorder service. After validation, the recorder service stores the host in PostgreSQL and returns the host ID to the decoder service. Each packet is then linked to its corresponding host ID (returned by the recorder microservice) and saved in ElasticSearch using the [Bulk API](https://www.elastic.co/guide/en/elasticsearch/reference/current/docs-bulk.html).

Once the decoding process is complete, a network graph is generated and saved in MongoDB using the specified format:

![PCAP file decoding, scanning and indexing](./doc/diagrams/scan-flow.png)

## 5. Directory structure

The following diagram shows the directory structure of the project:

```bash
.
├── client # Client web application (Next.js + Typescript + ChakraUI)
├── decoder # Decoder microservice (Golang + gRPC + GraphQL)
├── recorder # Recorder microservice (Golang + gRPC + gRPC)
├── router # API Gateway (Apollo Federation 2.0 + Apollo Router)
├── keycloak # Keycloak (Identity and Access Management)
├── grpc # gRPC proto files and Go code generation
└── doc # Documentation (diagrams, etc.)
```

## 6. Additional tools

- [**Snyk**](https://snyk.io/) - Snyk is a developer-first platform that helps developers use open source code and stay secure. Snyk’s CLI and CI/CD plugins identify vulnerabilities and license issues in open source dependencies, helping developers fix them early in the development process.
