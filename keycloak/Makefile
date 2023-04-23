export:
	@echo "Exporting Keycloak realms to ./config/realms.json;"
	@docker exec -u root -it keycloak /bin/sh -c "bash /opt/keycloak/bin/kc.sh export --file /opt/keycloak/data/import/realms.json"
	@echo "Done!"