# Wiremap

<p align="center">
	<img alt="Wiremap logo" src="./doc/assets/images/logo.png" />
</p>
<p align="center"><strong>🛰️ A sophisticated network mapper and analyser</strong></p>

## System architecture

<p align="center">
	<img alt="Wiremap system architecture" src="./doc/system-architecture.png" />
</p>

## Tech stack

### Frontend

- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Next.js](https://nextjs.org/)
- [Chakra UI](https://chakra-ui.com/)
- [Apollo Client](https://www.apollographql.com/docs/react/)
- [Stale While Revalidate](https://swr.vercel.app/)

### Backend

The backend has a microservice architecture, with two services:

1. `decoder`
2. `recorder`

The services are written entirely in [Go](https://golang.org/) and the communication between clients and services is done through a [GraphQL Federation](https://www.apollographql.com/docs/federation/) gateway to provide a single API endpoint for all the clients.

The [supergraph](https://www.apollographql.com/supergraph/) (build using Apollo's [Rover CLI](https://www.apollographql.com/docs/rover/)) resulting from the federation is self-hosted using [Apollo Router](https://www.apollographql.com/docs/router/). This allows us to:

- Easily scale horizontally the services by adding more replicas
- Easily add new services without having to change the clients
- Mask the internal architecture of the services from the clients

In addition, to easily manage the services containers, we use [Docker Compose](https://docs.docker.com/compose/).

#### Decoder

Decodes PCAP files and stores the extracted packets into ElasticSearch. It also provides a GraphQL API to query the data.

Tech stack:

- [Go](https://golang.org/)
- [ElasticSearch](https://www.elastic.co/) + [Kibana](https://www.elastic.co/kibana)
- [gqlgen](https://gqlgen.com/)
- [gopacket](https://github.com/google/gopacket)

#### Recorder

Keeps track of the scanned PCAP files and the hosts that were found during the scan. It also provides a GraphQL API to query the data.
  
Tech stack:

- [Go](https://golang.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [gqlgen](https://gqlgen.com/)
- [Ent](https://entgo.io/)