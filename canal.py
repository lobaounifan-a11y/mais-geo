"""Atualiza canal.js com os números do canal no YouTube. Uso: python3 canal.py
O GitHub roda este arquivo sozinho toda semana (.github/workflows/canal.yml)."""
import json,os,re,subprocess
h=subprocess.run(["curl","-sSL","-m","30","-H","Accept-Language: pt-BR","https://www.youtube.com/@MaisGeo/about?hl=pt-BR"],capture_output=True,text=True).stdout
i=h.find('"aboutChannelViewModel":{');b=h[i:i+6000] if i>=0 else ""
def pega(k,fim):
    m=re.search(r'"%s":"([\d.,]+(?:\s(?:mil|mi))?)(?:\sde)?\s%s'%(k,fim),b)
    return m and re.sub(r"\s"," ",m[1])
d=dict(inscritos=pega("subscriberCountText","inscrito"),videos=pega("videoCountText","vídeo"),visualizacoes=pega("viewCountText","visualiza"))
if not all(d.values()):raise SystemExit("Nada mudou. O YouTube não devolveu todos os números: %s"%d)
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"canal.js"),"w",encoding="utf-8").write("/* Gerado por canal.py */\nconst CANAL="+json.dumps(d,ensure_ascii=False)+";\n")
print(d)
