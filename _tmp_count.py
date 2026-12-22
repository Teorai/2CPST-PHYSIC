import io, re, collections
t=io.open('src/data/seed.ts','r',encoding='utf-8',errors='ignore').read()
ids=re.findall(r"id: 'q-(ch[0-9])-[0-9]+'", t)
print(collections.Counter(ids))
print('total', len(ids))
