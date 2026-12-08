export default function HeaderFilter({id,label,placeholder,value,onChange,count,singular,plural}:{
 id:string;label:string;placeholder:string;value:string;onChange:(value:string)=>void;count:number;singular:string;plural:string;
}){
 return <search className="header-filter" aria-label={label}>
  <div className="header-filter-field"><label htmlFor={id} className="sr-only">{label}</label><input id={id} type="search" enterKeyHint="search" autoCapitalize="none" autoCorrect="off" spellCheck={false} value={value} placeholder={placeholder} onChange={event=>onChange(event.target.value)}/></div>
  <p role="status" aria-atomic="true">{count} {count===1?singular:plural}</p>
 </search>;
}
