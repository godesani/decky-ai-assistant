#!/usr/bin/env bash
# Run from Konsole as the Steam user. No sudo and no token handling.
set -euo pipefail
umask 077
[[ $EUID != 0 ]] || { echo "Run as your Steam user"; exit 1; }
root="$HOME/.local/share/decky-ai-assistant"
if [[ ! -d $root && -d $HOME/.local/share/decky-codex-ai ]]; then root="$HOME/.local/share/decky-codex-ai"; fi
mkdir -p "$root"/{bin,tasks} "$HOME/.local/bin"
cd "$root/tasks"
export PATH="$root/bin:$HOME/.local/bin:/usr/local/bin:/usr/bin:/bin"
# Decky may stop an install without letting the trap run, so it cleans this folder itself.
if [[ ${2:-} == --install-only ]]; then tmp=$(mktemp -d "$root/login-setup.XXXXXX"); else tmp=$(mktemp -d); fi
trap 'rm -rf -- "$tmp"' EXIT
fetch(){ curl -fL --proto '=https' --proto-redir '=https' --retry 2 "$1" -o "$2"; }
choice=${1:-}
if [[ -z $choice ]]; then
 echo 'Decky AI Assistant  |  설치 및 로그인'
 echo '1  Codex    2  Claude Code    3  Gemini    4  한국어 음성 인식    5  Claude 휴대폰 연결 처음 설정'
 read -r -p '선택 > ' choice
fi
case "$choice" in
 1|codex)
  if ! command -v codex >/dev/null; then
   echo 'OpenAI Codex CLI · 설치 후 브라우저에서 로그인하세요.'
   fetch https://api.github.com/repos/openai/codex/releases/tags/rust-v0.180.0 "$tmp/release"
   read -r url hash < <(python3 - "$tmp/release" <<'PY'
import sys,json
x=next(a for a in json.load(open(sys.argv[1]))["assets"] if a["name"]=="codex-package-x86_64-unknown-linux-musl.tar.gz")
assert x["browser_download_url"].startswith("https://github.com/openai/codex/releases/")
print(x["browser_download_url"],x["digest"].split(":")[1])
PY
)
   fetch "$url" "$tmp/codex.tgz"
   echo "$hash  $tmp/codex.tgz" | sha256sum -c -
   tar -xzf "$tmp/codex.tgz" -C "$root" --no-same-owner
  fi
  [[ ${2:-} == --install-only ]] || codex login ;;
 2|claude)
  if ! command -v claude >/dev/null; then
   fetch https://claude.ai/install.sh "$tmp/claude.sh"
   bash "$tmp/claude.sh"
  fi
  [[ ${2:-} == --install-only ]] || claude auth login --claudeai ;;
 3|gemini)
  if ! command -v agy >/dev/null; then
   fetch https://antigravity.google/cli/install.sh "$tmp/agy.sh"
   bash "$tmp/agy.sh" --dir "$HOME/.local/bin"
  fi
  [[ ${2:-} == --install-only ]] || agy login ;;
 5|trust) echo "Claude Code에서 작업 폴더를 확인하고 신뢰할 경우에만 승인하세요. 이후 /exit 로 종료하세요."
  claude
  echo
  echo "이어서 원격 제어를 켤지 묻습니다. 폰에서 이 기기를 조종하려면 y 를 입력하세요."
  echo "연결 주소가 나오면 Ctrl+C 로 끄고, Decky에서 휴대폰 연결을 켜세요."
  claude remote-control --spawn session --permission-mode default --name 'Decky AI Assistant' ;;
 4|voice)
  echo '한국어 음성 인식 · Whisper small Q5 + pywhispercpp'
  cd "$tmp"
  python3 - <<'PY'
import urllib.request,json,zipfile,hashlib,io,pathlib
d=json.load(urllib.request.urlopen("https://pypi.org/pypi/uv/0.14.0/json"))
f=next(f for f in d['urls'] if 'manylinux2014_x86_64' in f['filename'])
b=urllib.request.urlopen(f['url']).read()
if hashlib.sha256(b).hexdigest()!=f["digests"]["sha256"]: raise ValueError("uv checksum")
z=zipfile.ZipFile(io.BytesIO(b));p=pathlib.Path("uv");p.write_bytes(z.read(next(k for k in z.namelist() if k.endswith("/uv"))));p.chmod(0o700)
PY
  ./uv pip install --python /usr/bin/python3 --only-binary :all: --target "$root/libs" pywhispercpp==1.5.3
  fetch https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-small-q5_1.bin "$tmp/model"
  echo "ae85e4a935d7a567bd102fe55afc16bb595bdb618e11b2fc7591bc08120411bb  $tmp/model" | sha256sum -c -
  mv "$tmp/model" "$root/ko.bin" ;;
 *) exit 2 ;;
esac
echo '완료 · Decky에서 이 AI를 고르고 로그인 확인을 누르세요.'
