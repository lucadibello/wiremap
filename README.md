# Wiremap

<p align="center">
	<img alt="Wiremap logo" src="./doc/assets/images/logo.png" />
</p>
<p align="center"><strong>🛰️ A sophisticated network mapper and analyser</strong></p>

# Tech stack

## Client side
- React + Typescript + Chakra UI (https://chakra-ui.com/getting-started/cra-guide)
- Stale-While-Revalidate (SWR)
- React-Router v6 (https://reactrouter.com) 

## Server side
- Spring Boot ([View configuration here](https://start.spring.io/#!type=maven-project&language=java&platformVersion=3.0.3&packaging=jar&jvmVersion=17&groupId=ch.supsi&artifactId=wiremap&name=wiremap&description=Wiremap%20application%20backend&packageName=ch.supsi.wiremap&dependencies=graphql,web,postgresql,lombok,data-jpa,devtools)):
	- Spring for GraphQL
	- Spring Web
	- Lombok
	- Spring Boot DevTools
	- Spring Data JPA
	- PostgreSQL Driver

