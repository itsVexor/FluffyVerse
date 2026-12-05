// A demo project is never allowed to fall through to production endpoints.
export const DEMO_PROJECT='demo-fluffyverse-spark145';
export const DEMO_NAMESPACE=DEMO_PROJECT+'-default-rtdb';
export const DEMO_ORIGIN='http://127.0.0.1:18745';
export function localPilotMode(config,location){
 const requested=config?.localPilot145===true;
 const demo=typeof config?.projectId==='string'&&config.projectId.startsWith('demo-');
 if(!requested&&!demo&&location?.origin!==DEMO_ORIGIN)return false;
 if(!requested||config.projectId!==DEMO_PROJECT||location?.origin!==DEMO_ORIGIN||config.apiKey!=='demo-fluffyverse-key'||config.databaseURL!==`http://127.0.0.1:9000?ns=${DEMO_NAMESPACE}`||config.authDomain!=='127.0.0.1')throw Error('unsafe-local-pilot-config');
 return true;
}
