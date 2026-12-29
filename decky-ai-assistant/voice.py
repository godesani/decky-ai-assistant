"""One utterance, mono 16 kHz signed PCM, no on-disk recording."""
import sys
from pathlib import Path
root=Path.home()/".local/share/decky-ai-assistant"
if not root.exists(): root=Path.home()/".local/share/decky-codex-ai"
sys.path.insert(0,str(root/"libs"))
import numpy as np
from pywhispercpp.model import Model

def recognize(data):
    a=np.frombuffer(data,dtype="<i2").astype(np.float32)/32768
    if a.size<6400 or np.max(np.abs(a))<0.003: return ""
    a=np.pad(a,(1600,6400))
    m=Model(str(root/"ko.bin"),n_threads=4,language="ko",print_progress=False,
            print_realtime=False,print_timestamps=False,translate=False,no_context=True)
    return " ".join(s.text.strip() for s in m.transcribe(a) if s.text.strip()).strip()

if __name__=="__main__":
    print(recognize(sys.stdin.buffer.read()))
