import type { Holding, Transaction } from "./types";
export const finite=(n:number,fallback=0)=>Number.isFinite(n)?n:fallback;
export const marketValue=(shares:number,price?:number)=>price==null?null:finite(shares*price);
export const costBasis=(shares:number,avgCost:number)=>finite(shares*avgCost);
export const unrealizedGain=(h:Holding)=>finite(h.shares*(h.price-h.avgCost));
export const unrealizedReturn=(h:Holding)=>h.avgCost>0?finite((h.price/h.avgCost-1)*100):null;
export const dailyGain=(h:Holding)=>finite(h.shares*(h.price-h.previousClose));
export const portfolioValue=(holdings:Holding[],cash=0)=>finite(holdings.filter(h=>!h.archived).reduce((s,h)=>s+(marketValue(h.shares,h.price)??0),cash));
export const portfolioWeight=(h:Holding,total:number)=>total>0?finite(marketValue(h.shares,h.price)!/total*100):0;
export function applyTransaction(holding:Holding|undefined,tx:Transaction):Holding{
  const base=holding??{id:tx.ticker,ticker:tx.ticker,company:tx.ticker,sector:"Other",shares:0,avgCost:0,price:tx.price,previousClose:tx.price,rating:"Watch",confidence:50,risk:50,updated:tx.date};
  if(tx.type==="SELL"&&tx.shares>base.shares)throw new Error("Sale exceeds available shares");
  if(tx.type==="BUY"){const shares=base.shares+tx.shares;return{...base,shares,avgCost:shares?finite((base.shares*base.avgCost+tx.shares*tx.price+tx.fees)/shares):0};}
  if(tx.type==="SELL")return{...base,shares:base.shares-tx.shares,archived:base.shares-tx.shares===0};
  if(tx.type==="SPLIT")return{...base,shares:base.shares*tx.shares,avgCost:tx.shares?base.avgCost/tx.shares:base.avgCost};
  if(tx.type==="ADJUSTMENT")return{...base,shares:tx.shares,avgCost:tx.price};
  return base;
}
export function realizedGain(transactions:Transaction[]){let shares=0,cost=0,gain=0;for(const t of [...transactions].sort((a,b)=>a.date.localeCompare(b.date))){if(t.type==="BUY"){cost=(shares*cost+t.shares*t.price+t.fees)/(shares+t.shares);shares+=t.shares}else if(t.type==="SELL"){gain+=t.shares*(t.price-cost)-t.fees;shares-=t.shares}}return finite(gain)}
export function simulatePurchase(h:Holding,amount:number,holdings:Holding[],cash:number){const before=portfolioValue(holdings,cash);const shares=h.price>0?amount/h.price:0;const newValue=h.shares*h.price+amount;return{shares:finite(shares),newPositionValue:finite(newValue),newWeight:before>0?finite(newValue/before*100):0,newCash:Math.max(0,cash-amount),violatesCash:amount>cash};}
export const normalizeScore=(value:number,min=0,max=100)=>max===min?50:Math.min(100,Math.max(0,(value-min)/(max-min)*100));
export const dedupeSnapshot=<T extends {portfolioId:string;scheduledFor:string}>(items:T[],next:T)=>items.some(x=>x.portfolioId===next.portfolioId&&x.scheduledFor===next.scheduledFor)?items:[...items,next];
