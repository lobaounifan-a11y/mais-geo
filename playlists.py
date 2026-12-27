"""Atualiza playlists.js com as playlists do canal. Uso: python3 playlists.py
Playlist nova: ponha o código e o nome em GRUPOS. Vídeo novo numa playlist já listada entra sozinho.
Título: a limpeza é automática; para trocar um, use NOMES (código do vídeo: título)."""
import json,os,re,subprocess
from concurrent.futures import ThreadPoolExecutor
GRUPOS=[("Geografia",[
 ("PLdrgHNgDidSDiWJow1VNT0WBDspQP8HA5","Geohistória de Goiás"),
 ("PLdrgHNgDidSC2w0s8675qqoFdRO1Gge5Y","Atualidades"),("PLdrgHNgDidSAUGNXYW5KFUHL90i3Ju96s","Geopolítica"),("PLdrgHNgDidSAHAP0YEAlbjE1Vit526J-8","Geografia Física"),
 ("PLdrgHNgDidSCgcCBnZmh3cTa7OXqSm-H6","Hidrografia"),("PLdrgHNgDidSBCsgBjhSzIWxGy6gG7jBGH","População e Urbanização"),("PLdrgHNgDidSA8RJv79-nLye4gBHFfg69w","Cartografia e Localização"),
 ("PLdrgHNgDidSBftOemriDX6LNIW6BBs1R4","Fases do Capitalismo"),("PLdrgHNgDidSCupl1bTs6aaOmDXfPZU7OH","Aulas ao vivo"),("PLdrgHNgDidSBf0FC0YcwB5ONzvTcU5aou","Copa do Mundo")]),
 ("Enem, redação e entrevistas",[
 ("PLdrgHNgDidSCwbVYy2SvlQYwEX00XF3fN","Dicão Enem 2022"),("PLdrgHNgDidSCbAeNw-dszCZsk4lc4KY1l","Dicão Enem 2021"),("PLdrgHNgDidSAwrl8tUhuuDujCiS2FSmmv","Vídeos do Aulão"),
 ("PLdrgHNgDidSB7jCtZ_2X-2RAdLcPcngyW","Ciências da Natureza no Enem"),("PLdrgHNgDidSBhVqq6XvD68G86DStdkpXM","Redação"),("PLdrgHNgDidSAElDmmCVop-gXSeYw3L35X","Curso Temas de Redação"),("PLdrgHNgDidSCUdXQiWoAchf-zyRcPiCOP","Antenados na Ciência")])]
NOMES={"1GmGT8IqXjU":"Geopolítica do século XX: tudo sobre o 11 de Setembro","B_q_BG9FDZA":"Putin perdeu a cabeça! Seria uma nova Guerra Fria?"}
SIGLAS={x.lower():x for x in "Enem Brasil Rio Janeiro Hollywood Putin Ku Klux Klan Boko Haram África Oriente Médio Black Bloc Síria Somália Terra Goiás Paulo Freire IDH SUS COP26 EUA China Copa Copas Mundo Rafael Procópio Altemir Noslen Douglas Gomes Tat Rezende Caju Tamires Beto Brito Oswaldo Eduardo Lobos Dudu".split()}
def sh(*a):return subprocess.run(["curl","-sS","-m","30",*a],capture_output=True,text=True).stdout
def walk(o,k):
    if isinstance(o,dict):
        for a,b in o.items():
            if a==k:yield b
            else:yield from walk(b,k)
    elif isinstance(o,list):
        for b in o:yield from walk(b,k)
def limpa(i,t):
    if i in NOMES:return NOMES[i]
    t=re.sub(r"[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\ufe0f\u2668\u26d4]|\(\+GEO\)|\s#\S+","",t,flags=re.I);t=re.sub(r"\s+"," ",t).strip()
    t=re.sub(r"\s*[-|]\s*(DIC[ÃA]O ENEM|Canal Mais Geo.*|Podcast Antenados na Ciência|Mais Geo temas de redação|Live|Mais Geo)$","",t,flags=re.I)
    t=re.sub(r"^(Mais Geo\s*[-:]?|(Geopolítica|Geografia)\s*[-:])\s+(?=[A-ZÀ-Ú\"0-9])(?!na Copa|do s|da Á|Ambiental)","",t) if not t.startswith("Geografia no") else t
    L=[c for c in t if c.isalpha()]
    if sum(c.isupper() for c in L)>.6*len(L):t=" ".join(re.sub(r"\w+",lambda m:SIGLAS.get(m[0].lower(),m[0].lower()),w) for w in t.split());t=t[:1].upper()+t[1:]
    t=re.sub(r"^Mais geo (.)",lambda m:m[1].upper(),t);t=re.sub(r"\s*-?\s*DICÃO ENEM$|\s*\[Atualidades.*\]$| - corte da palestra.*$| - parte 0?1$","",t);t=re.sub(r"\bENEM\b|\benem\b","Enem",t)
    t=t.replace("de Goias","de Goiás").replace("Geohistoria","Geohistória").replace("Aulao palmeiras","Aulão de Palmeiras").replace("AULAO","Aulão")
    t=t.replace("Brasil Quadro Geral","Brasil: quadro geral").replace("La liga","La Liga").replace("Uso de chat Gpt","Uso do ChatGPT").replace("Geopolitica","Geopolítica").replace("LIVE","Live").replace("MEMES","memes").replace("HISTÓRICA","histórica").replace("KAHOOT","Kahoot").replace("01-","01 -").replace("Live - geografia","Live: Geografia").replace("F4scism0","Fascismo").replace("Vi0lência","Violência").replace("R#cismo","Racismo").replace("B0mba","Bomba").replace("Smatphone","Smartphone").replace("Maioriade","Maioridade").replace("Exercicios","Exercícios").replace("Geopoliticas","Geopolíticas")
    return re.sub(r"\s+([?!,])",r"\1",t).strip(" -")
def lista(p):
    h=sh("-H","Accept-Language: pt-BR","https://www.youtube.com/playlist?list="+p[0]);m=re.search(r"var ytInitialData = (\{.*?\});</script>",h,re.S);d=json.loads(m[1]);o={}
    for v in walk(d,"lockupViewModel"):
        i=v.get("contentId","")
        if len(i)!=11:continue
        q=v["metadata"]["lockupMetadataViewModel"];au=next((x["text"]["content"] for r in walk(q,"metadataRows") for z in r for x in z.get("metadataParts",[]) if "text" in x),"")
        if au=="Mais Geo":o[i]=[limpa(i,q["title"]["content"]),next((b.get("text","") for b in walk(v,"thumbnailBadgeViewModel")),"")]
    for v in walk(d,"playlistVideoRenderer"):
        if v.get("shortBylineText",{}).get("runs",[{}])[0].get("text")=="Mais Geo":o[v["videoId"]]=[limpa(v["videoId"],v["title"]["runs"][0]["text"]),v.get("lengthText",{}).get("simpleText","")]
    return p,o
def em_pe(i):
    try:j=json.loads(sh(f"https://www.youtube.com/oembed?url=https://www.youtube.com/shorts/{i}&format=json"));return j["height"]>j["width"]
    except Exception:return False
if __name__=="__main__":
    todas=[p for _,g in GRUPOS for p in g]
    with ThreadPoolExecutor(6) as x:
        R={p[0]:o for p,o in x.map(lista,todas)};curto=sorted({i for o in R.values() for i,v in o.items() if v[1].count(":")==1 and int(v[1].split(":")[0])<3});pe=dict(zip(curto,x.map(em_pe,curto)))
    vazia=[p[1] for p in todas if not R[p[0]]]
    if vazia:raise SystemExit("Nada mudou. Playlists sem vídeo na resposta do YouTube: "+", ".join(vazia))
    out=[dict(g=g,p=[dict(id=i,t=t,v=[[k,*v]+([1] if pe.get(k) else []) for k,v in R[i].items()]) for i,t in ps]) for g,ps in GRUPOS]
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"playlists.js"),"w").write("/* Gerado por playlists.py. Cada vídeo: [código, título, duração, 1 se for em pé] */\nconst PLAYLISTS="+json.dumps(out,ensure_ascii=False,separators=(",",":")).replace('{"id"','\n{"id"')+";\n")
    for i,t in todas:print(t,len(R[i]))
    print("em pé:",[k for k,v in pe.items() if v])
