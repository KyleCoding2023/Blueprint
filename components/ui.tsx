import{ArrowDownRight,ArrowUpRight,Info}from"lucide-react";
export const Money=({value}:{value:number})=><>{value.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})}</>;
export const Percent=({value}:{value:number})=><span className={value>=0?'positive':'negative'}>{value>=0?<ArrowUpRight size={12} style={{display:'inline'}}/>:<ArrowDownRight size={12} style={{display:'inline'}}/>}{Math.abs(value).toFixed(2)}%</span>;
export function PageHead({title,description,children}:{title:string;description:string;children?:React.ReactNode}){return <div className="page-head"><div><div className="eyebrow">MarketEdge intelligence</div><h1>{title}</h1><div className="muted">{description}</div></div>{children}</div>}
export function Empty({title,body}:{title:string;body:string}){return <div className="card" style={{textAlign:'center',padding:50}}><Info className="muted"/><h3>{title}</h3><p className="muted">{body}</p></div>}
