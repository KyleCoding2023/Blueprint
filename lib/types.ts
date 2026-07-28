export type TransactionType = "BUY"|"SELL"|"DIVIDEND"|"SPLIT"|"FEE"|"ADJUSTMENT";
export type Holding={id:string;ticker:string;company:string;sector:string;shares:number;avgCost:number;price:number;previousClose:number;rating:string;confidence:number;risk:number;speculative?:boolean;updated:string;archived?:boolean};
export type Transaction={id:string;ticker:string;type:TransactionType;shares:number;price:number;fees:number;date:string;notes?:string;source:string};
export type Decision={id:string;date:string;stance:string;confidence:number;regime:string;portfolioValue:number;opportunity:string;risk:string;status:string;summary:string};
export type NewsItem={id:string;category:string;headline:string;source:string;published:string;tickers:string[];sentiment:"Positive"|"Neutral"|"Negative";relevance:number;summary:string;impact:string;url:string};
export type PortfolioState={name:string;buyingPower:number;holdings:Holding[];transactions:Transaction[];decisions:Decision[];settings:{risk:string;horizon:string;maxPosition:number;maxSector:number;cashReserve:number;benchmark:string;plainEnglish:boolean};lastRefresh:string;audit:{id:string;action:string;date:string}[]};
