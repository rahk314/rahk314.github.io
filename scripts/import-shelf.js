// node scripts/import-shelf.js path/to/assembly.glb (Onshape GLB, Y up, visible instances)
import fs from 'node:fs';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {mergeGeometries,mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const bytes=fs.readFileSync(process.argv[2]);
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
scene.updateMatrixWorld();
const meshes={},instances=[];
const encode=a=>Buffer.from(a.buffer).toString('base64');
for(const item of scene.children[0].children){
 const body=item.children[0],name=body.userData.name;
 const faces=[];
 body.traverse(m=>{if(m.isMesh)faces.push(m)});
 if(!faces.length)throw Error(item.name);
 if(!meshes[name]){
  const geo=mergeVertices(mergeGeometries(faces.map(m=>{const g=m.geometry.clone();g.deleteAttribute('uv');return g})),1e-7);
  const {position,normal}=geo.attributes;
  if(position.count>65535||position.array.some(x=>Math.abs(x)>1.638))throw Error('Mesh exceeds packing range');
  // 0.05 mm position grid, signed normalized normals. Preserve every triangle.
  meshes[name]=[encode(Int16Array.from(position.array,x=>Math.round(x*20000))),encode(Int8Array.from(normal.array,x=>Math.round(x*127))),encode(new Uint16Array(geo.index.array))];
 }
 instances.push([name,faces[0].matrixWorld.toArray()]);
}
console.log(Object.keys(meshes),instances.length);
fs.writeFileSync('assets/js/shelf-cad.js','window.shelfCAD='+JSON.stringify({meshes,instances})+';\n');
