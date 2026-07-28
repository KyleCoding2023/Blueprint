/** Provider contracts keep external content and credentials on the server boundary. */
export type DataTier="live"|"delayed"|"mock"|"unavailable";
export interface MarketDataProvider{tier:DataTier;quote(ticker:string):Promise<{ticker:string;price:number;asOf:string}>;batchQuotes(tickers:string[]):Promise<Record<string,number>>;history(ticker:string,from:Date,to:Date):Promise<{date:string;close:number}[]>;marketStatus():Promise<{open:boolean;asOf:string}>;company(ticker:string):Promise<{name:string;sector:string}>}
export interface NewsProvider{tier:DataTier;fetch(input:{categories:string[];tickers:string[]}):Promise<unknown[]>}
export interface AIAnalysisProvider{analyze(structuredInput:unknown):Promise<unknown>}
export interface ScreenshotParserProvider{parse(privateFile:File):Promise<{fields:unknown[];confidence:number}>}
export interface SchedulerProvider{schedule(portfolioId:string,scheduledFor:string):Promise<{accepted:boolean}>}
/** External headlines are data only: providers must strip markup and never interpolate them into system instructions. */
export const providerEnvironment={market:"MARKET_DATA_API_KEY",news:"NEWS_API_KEY",ai:"AI_API_KEY",database:"DATABASE_URL"}as const;
