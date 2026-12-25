'use client';
import {create} from 'zustand';
import {persist,createJSONStorage} from 'zustand/middleware';
export type CartLine={key:string;productId:string;slug:string;name:string;price:number;image:string;variant?:string;quantity:number};
type CartState={items:CartLine[];open:boolean;add:(item:Omit<CartLine,'key'|'quantity'>,quantity?:number)=>void;remove:(key:string)=>void;setQuantity:(key:string,n:number)=>void;setOpen:(open:boolean)=>void;clear:()=>void};
export const useCart=create<CartState>()(persist((set)=>({items:[],open:false,add:(product,q=1)=>set(s=>{const key=`${product.productId}:${product.variant||''}`;const exists=s.items.find(x=>x.key===key);return{open:true,items:exists?s.items.map(x=>x.key===key?{...x,quantity:x.quantity+q}:x):[...s.items,{...product,key,quantity:q}]}}),remove:key=>set(s=>({items:s.items.filter(x=>x.key!==key)})),setQuantity:(key,n)=>set(s=>({items:n<1?s.items.filter(x=>x.key!==key):s.items.map(x=>x.key===key?{...x,quantity:n}:x)})),setOpen:open=>set({open}),clear:()=>set({items:[]})}),{name:'edgelab-cart',storage:createJSONStorage(()=>localStorage)}));
