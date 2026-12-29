"""Reproduce the five compact streams from the fallback campus file. Requires numpy.
From the repository root run python tools/pack_layers.py and then node verify.mjs.
Does not touch the source GLB. Re-verify all generated assets before publishing.
"""
import gzip,hashlib,json,struct
from pathlib import Path
import numpy as np

root=Path(__file__).resolve().parents[1]/'docs/outputs'

def pack(data):
    assert data[:4]==b'glTF' and struct.unpack_from('<I',data,8)[0]==len(data)
    size=struct.unpack_from('<I',data,12)[0]
    item=json.loads(data[20:20+size])
    fields=[]
    for a in item['accessors']:
        v=item['bufferViews'][a['bufferView']]
        width={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']]
        assert not a.get('byteOffset') and not v.get('byteStride')
        assert a['componentType']==(5125 if width==1 else 5126)
        assert v['byteLength']==4*width*a['count']
        fields.append((28+size+v.get('byteOffset',0),a['count'],width))
    first=min(fields)[0]
    assert first%4==0
    source=np.frombuffer(data,dtype='<u4')
    words=np.empty((len(data)-first)//4,dtype='<u4')
    i=0
    for offset,count,width in sorted(fields):
        assert offset==first+i*4
        lane=source[offset//4:offset//4+count*width].reshape(-1,width).T.copy(order='C')
        lane[:,1:]-=lane[:,:-1]
        words[i:i+count*width]=((lane<<1)^-(lane>>31)).ravel()
        i+=count*width
    assert len(words)==i
    return [data[:first],*(x.tobytes() for x in words.view(np.uint8).reshape(-1,4).T)]

if __name__=='__main__':
    glb=gzip.decompress((root/'tiles/world.bin').read_bytes())
    target=root/'transfer'
    target.mkdir(exist_ok=True)
    header,*lanes=pack(glb)
    pos=0
    parts=[]
    for n,block in enumerate([header,*lanes]):
        b=gzip.compress(block,compresslevel=9,mtime=0)
        name=f'base{n}-{hashlib.sha256(b).hexdigest()[:10]}.bin'
        (target/name).write_bytes(b)
        parts.append([name,pos,len(b)])
        pos+=len(block)
    new=json.dumps(dict(hash=hashlib.sha256(glb).hexdigest(),length=len(glb),start=len(header),blocks=parts,layout='zz'),separators=(',',':'))
    layout=target/'layout.json'
    previous=layout.read_text('utf8').strip()
    worker=root/'stream.js'
    source=worker.read_text('utf8')
    assert source.count(previous)==1
    worker.write_text(source.replace(previous,new),'utf8')
    layout.write_text(new,'utf8')
    print(len(glb),'bytes decoded,',sum(p[2] for p in parts),'bytes sent')
