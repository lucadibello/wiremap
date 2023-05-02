import { TokenSet } from 'next-auth'

interface KeycloakOpenIdConnectConfiguration {
  issuer: URL
  authorization_endpoint: URL
  token_endpoint: URL
  introspection_endpoint: URL
  userinfo_endpoint: URL
  end_session_endpoint: URL
  frontchannel_logout_session_supported: boolean
  frontchannel_logout_supported: boolean
  jwks_uri: URL
  check_session_iframe: URL
  grant_types_supported: string[]
  acr_values_supported: string[]
  response_types_supported: string[]
  subject_types_supported: string[]
  id_token_signing_alg_values_supported: string[]
  id_token_encryption_alg_values_supported: string[]
  id_token_encryption_enc_values_supported: string[]
  userinfo_signing_alg_values_supported: string[]
  userinfo_encryption_alg_values_supported: string[]
  userinfo_encryption_enc_values_supported: string[]
  request_object_signing_alg_values_supported: string[]
  request_object_encryption_alg_values_supported: string[]
  request_object_encryption_enc_values_supported: string[]
  response_modes_supported: string[]
  registration_endpoint: URL
  token_endpoint_auth_methods_supported: string[]
  token_endpoint_auth_signing_alg_values_supported: string[]
  introspection_endpoint_auth_methods_supported: string[]
  introspection_endpoint_auth_signing_alg_values_supported: string[]
  authorization_signing_alg_values_supported: string[]
  authorization_encryption_alg_values_supported: string[]
  authorization_encryption_enc_values_supported: string[]
  claims_supported: string[]
  claim_types_supported: string[]
  claims_parameter_supported: boolean
  scopes_supported: string[]
  request_parameter_supported: boolean
  request_uri_parameter_supported: boolean
  require_request_uri_registration: boolean
  code_challenge_methods_supported: string[]
  tls_client_certificate_bound_access_tokens: boolean
  revocation_endpoint: URL
  revocation_endpoint_auth_methods_supported: string[]
  revocation_endpoint_auth_signing_alg_values_supported: string[]
  backchannel_logout_supported: boolean
  backchannel_logout_session_supported: boolean
  device_authorization_endpoint: URL
  backchannel_token_delivery_modes_supported: string[]
  backchannel_authentication_endpoint: URL
  backchannel_authentication_request_signing_alg_values_supported: string[]
  require_pushed_authorization_requests: boolean
  pushed_authorization_request_endpoint: URL
  mtls_endpoint_aliases: {
    token_endpoint: URL
    revocation_endpoint: URL
    introspection_endpoint: URL
    device_authorization_endpoint: URL
    registration_endpoint: URL
    userinfo_endpoint: URL
    pushed_authorization_request_endpoint: URL
    backchannel_authentication_endpoint: URL
  }
}

interface KeycloakApplicationAuthInput {
  clientId: string
  clientSecret: string
}

/**
 * Refreshes the Keycloak access token using the refresh token provided after login
 * @param refreshToken Refresh token issued by Keycloak
 */
const refreshToken = async (
  input: KeycloakApplicationAuthInput,
  refreshToken: string
): Promise<TokenSet> => {
  // Fetch the OpenID configuration
  const openIdConfig = await fetchOpenIdConfig()

  // Print the OpenID configuration
  console.log(
    'OpenID token endpoint: ',
    openIdConfig.mtls_endpoint_aliases.token_endpoint
  )

  // Ensure that the Keycloak instance supports token refresh
  if (!openIdConfig.grant_types_supported.includes('refresh_token')) {
    throw new Error('Token refresh is not supported by the Keycloak instance')
  }

  // Look for the token endpoint
  let tokenEndpoint =
    openIdConfig.token_endpoint ||
    openIdConfig.mtls_endpoint_aliases.token_endpoint
  if (!tokenEndpoint) {
    throw new Error('Token endpoint is not defined')
  }

  // Send the request to the token endpoint
  const response = await fetch(tokenEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    // Build the request body
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: input.clientId,
      client_secret: input.clientSecret,
      refresh_token: refreshToken,
    }),
  })

  const tokens: TokenSet = await response.json()
  if (!response.ok) throw tokens
  return tokens
}

const fetchOpenIdConfig =
  async (): Promise<KeycloakOpenIdConnectConfiguration> => {
    // Build full url
    if (!process.env.KEYCLOAK_ISSUER) {
      throw new Error('KEYCLOAK_ISSUER is not defined')
    }
    const url = `${process.env.KEYCLOAK_ISSUER}/.well-known/openid-configuration`

    // fetch the OpenID configuration
    const response = await fetch(url)
    // Parse the response as JSON
    const json = (await response.json()) as KeycloakOpenIdConnectConfiguration
    return json
  }

export { refreshToken }
