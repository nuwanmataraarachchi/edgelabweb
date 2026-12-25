export type PaymentResult={status:'PROCESSING'|'SUCCEEDED'|'FAILED';reference:string;redirectUrl?:string};export interface PaymentProvider{initiate(input:{orderId:string;amount:number}):Promise<PaymentResult>;}
/** Safe local sandbox. It never contacts Koko and never represents a live charge. */
export class MockKokoProvider implements PaymentProvider{async initiate({orderId}: {orderId:string;amount:number}):Promise<PaymentResult>{const failed=process.env.KOKO_MOCK_RESULT==='failed';return{status:failed?'FAILED':'SUCCEEDED',reference:`DEMO-${orderId.slice(-8).toUpperCase()}`};}}
