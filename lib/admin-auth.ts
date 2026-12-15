import {createHmac,timingSafeEqual} from 'node:crypto';
export function adminToken(){const secret=process.env.ADMIN_PASSWORD;if(!secret)throw new Error('ADMIN_PASSWORD is not configured');return createHmac('sha256',secret).update('shahlab-admin-session-v1').digest('hex');}
export function validAdminCookie(value?:string|null){if(!value||!process.env.ADMIN_PASSWORD)return false;const expected=adminToken();try{return timingSafeEqual(Buffer.from(value),Buffer.from(expected))}catch{return false}}
