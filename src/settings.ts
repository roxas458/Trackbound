export type Settings={quality:'low'|'high',muted:boolean,record:number};
export function loadSettings():Settings{try{const v=JSON.parse(localStorage.getItem('trackbound-settings')||'{}');return {quality:v.quality==='low'?'low':'high',muted:v.muted===true,record:typeof v.record==='number'&&Number.isFinite(v.record)?Math.max(0,v.record):0}}catch{return {quality:'high',muted:false,record:0}}}
export function saveSettings(s:Settings){try{localStorage.setItem('trackbound-settings',JSON.stringify(s))}catch{}}
