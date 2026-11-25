/** Split long authored paragraphs for reading without dropping or rewriting facts. */
export function readingParagraphs(paragraphs:string[]):string[]{
 return paragraphs.flatMap(paragraph=>{
  const sentences=paragraph.split(/(?<=[.!?])\s+/);
  const chunks:string[]=[];let chunk='';
  for(const sentence of sentences){if(chunk&&`${chunk} ${sentence}`.split(/\s+/).length>65){chunks.push(chunk);chunk='';}chunk=chunk?`${chunk} ${sentence}`:sentence;}
  if(chunk)chunks.push(chunk);return chunks;
 });
}
