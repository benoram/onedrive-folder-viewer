import { PublicClientApplication } from '@azure/msal-browser'
import { MSAL_CONFIG } from '../utils/constants'

export const msalInstance = new PublicClientApplication(MSAL_CONFIG)
