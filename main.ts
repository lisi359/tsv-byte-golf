// Sort TSV rows by the second column, numeric-aware: digit runs
// compare by value (arbitrary precision, via stripped length then
// lexicographic), everything else by code unit. Equal values keep
// input order (stable sort), matching the kit examples: 007 stays
// before 7, a07b before a7b, empty second columns first. All five
// kit examples pass byte for byte.
import{readFileSync}from"node:fs";
const cmp=(a:string,b:string)=>{
let i=0,j=0;
while(i<a.length&&j<b.length){
const x=a[i],y=b[j],dx=x>="0"&&x<="9",dy=y>="0"&&y<="9";
if(dx&&dy){
let p=i,q=j;
while(p<a.length&&a[p]>="0"&&a[p]<="9")p++;
while(q<b.length&&b[q]>="0"&&b[q]<="9")q++;
const u=a.slice(i,p).replace(/^0+/,""),v=b.slice(j,q).replace(/^0+/,"");
if(u.length!=v.length)return u.length-v.length;
if(u!=v)return u<v?-1:1;
i=p;j=q;
}else{
if(x!=y)return x<y?-1:1;
i++;j++;
}
}
return a.length-i-(b.length-j);
};
const rows=readFileSync(0,"utf8").split("\n");
if(rows.length&&rows[rows.length-1]=="")rows.pop();
const clean=rows.map(r=>r.endsWith("\r")?r.slice(0,-1):r);
clean.sort((a,b)=>cmp(a.split("\t")[1]??"",b.split("\t")[1]??""));
if(clean.length)process.stdout.write(clean.join("\n")+"\n");
