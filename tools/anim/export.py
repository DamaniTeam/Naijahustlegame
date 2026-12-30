import json,base64,math
d=json.load(open('/home/claude/anim/baked.json'))
WANT={"walk":("Walk_Formal_Loop",1),"idle":("Idle_Loop",2),"sit":("Sitting_Idle_Loop",2),"jog":("Jog_Fwd_Loop",1),"phone":("Idle_TalkingPhone_Loop",2),"talk":("Idle_Talking_Loop",2),"sitTalk":("Sitting_Talking_Loop",2),"dance":("Dance_Loop",1),"sitIn":("Sitting_Enter",1),"sitOut":("Sitting_Exit",1),"pick":("PickUp_Table",1)}
out={"keys":d["keys"],"c":{}}
for k,(nm,step) in WANT.items():
  c=d["clips"][nm];fr=c["frames"][::step];prev=None;buf=bytearray()
  for f in fr:
    row=[]
    for j,q in enumerate(f):
      n=math.sqrt(sum(v*v for v in q)) or 1;q=[v/n for v in q]
      if q[3]<0:q=[-v for v in q]
      for v in q:buf.append((int(round(v*127))+256)%256)
  out["c"][k]={"n":len(fr),"d":c["dur"],"b":base64.b64encode(bytes(buf)).decode()}
js="/* Naija Hustle - body animations from Quaternius Universal Animation Library 1 (CC0 1.0), retargeted to our MakeHuman rigs (anim/bake.py) */\nwindow.ANIMDATA="+json.dumps(out,separators=(',',':'))+";\n"
open('/home/claude/build/animdata.js','w').write(js);print(len(js))
