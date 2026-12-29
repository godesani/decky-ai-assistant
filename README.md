# Decky AI Assistant

**Steam Deck에서 한국어로 질문하고, 내 폰으로 내 스팀덱에 연결하세요.**
A Korean-first, unofficial Decky plugin for Codex, Claude Code and Gemini via Antigravity CLI.

[설치 ZIP 다운로드](https://github.com/godesani/decky-ai-assistant/releases/latest/download/Decky-AI-Assistant.zip) · [릴리스](https://github.com/godesani/decky-ai-assistant/releases) · [문제 신고](https://github.com/godesani/decky-ai-assistant/issues)

**v0.9.9 · 초기 공개판** — SteamOS x86-64의 스팀덱 한 대와 아이폰에서 세 서비스의 휴대폰 연결, 켜기와 끄기를 확인했습니다. 새 기기의 첫 설치와 브라우저 로그인, 실물 버튼 녹음은 추가 검증 중입니다. 원격 제어는 실험 기능입니다.

## 스팀덱 한 대로 시작하기

1. [Decky Loader](https://decky.xyz/)가 설치된 기기에서 위 **설치 ZIP**을 받습니다. GitHub의 Source code 압축은 플러그인 설치용이 아닙니다. 기존 비공개 시험판을 쓰던 경우 중복 단축키를 피하려면 시험판 플러그인을 먼저 끄고 제거하세요.
2. 게임 모드에서 … → Decky → 설정 → 개발자 모드를 켠 뒤 Developer → Install Plugin from ZIP에서 받은 파일을 선택합니다.
3. **데스크톱 모드**로 전환하고 앱 메뉴에서 **Decky AI Assistant 로그인**을 실행하세요. Mac이나 SSH는 필요 없습니다. 메뉴가 없다면 Konsole에서 다음 명령을 실행하세요.

```bash
bash "$HOME/homebrew/plugins/decky-ai-assistant/setup.sh"
```

4. 필요한 번호를 고르세요. ① Codex ② Claude Code ③ Gemini ④ 한국어 음성 인식 ⑤ Claude 휴대폰 연결 처음 설정. 항목별로 메뉴를 다시 실행하세요. CLI가 없으면 공식 배포처에서 설치합니다. 계정 인증은 각 서비스의 브라우저 또는 CLI에서 직접 진행하세요. 비밀번호나 인증 코드를 이슈에 올리지 마세요.
5. 게임 모드로 돌아와 사용할 AI를 선택하고 **계정 및 설치 → 고른 AI 로그인 확인**을 누릅니다. 「로그인됨」이 보이면 AI를 켜세요. 선택하지 않은 AI는 실행하지 않으므로 「고르면 확인」으로 표시됩니다. 서비스 변경 시 음성 입력이 꺼지므로 다시 켜세요. 로그인과 사용 한도는 서비스마다 다릅니다. 계정에 따라 추가 비용이나 조직의 승인이 필요할 수 있습니다.

### 음성 또는 텍스트 명령

- 기본 L4. 단축키 메뉴에서 L4·R4·L5·R5 하나 또는 두 개의 조합을 지정합니다. 기존 게임 동작도 전달됩니다.
- 눌러서 말하고 놓거나 패널에서 녹음 시작과 종료를 선택합니다. 최대 20초. 기본 PipeWire 입력을 사용하므로 헤드셋 연결 시 확인하세요.
- 인식 문장을 확인하고 수정한 후 전송하세요. 음성 모듈 없이도 텍스트 입력이 가능합니다. 각 요청은 새 대화입니다. 답변 읽기는 espeak-ng로 처음 260자까지 재생합니다.
- 일반 질문과 별도로 확인을 거쳐 작업 폴더 쓰기를 선택할 수 있습니다. 쓰기 예시로 “현재 폴더에 게임 설정 체크리스트를 checklist.txt로 만들어 줘”를 사용해 보세요. 서비스별 도구 범위가 다릅니다. Claude와 Gemini의 로컬 질문에서는 셸 도구를 제한합니다. Codex는 읽기 전용 또는 workspace-write 정책을 사용합니다. 원격 세션에서는 이 플러그인의 로컬 권한 설정이 적용되지 않습니다.

## 내 폰에서 내 스팀덱 제어하기

폰에 앱만 설치해도 자동 연결되지는 않습니다. **스팀덱과 폰에서 본인 계정과 같은 워크스페이스**를 사용하세요. 각 사용자가 직접 연결합니다. 개발자의 계정이나 공용 서버는 필요 없습니다.

1. Decky에서 해당 AI를 선택하고 켠 후 하단 **휴대폰 연결 켜기**에서 확인합니다.
2. 아래 앱에서 스팀덱을 선택하세요. 스팀덱이 켜져 있고 인터넷에 연결돼 있어야 합니다. 폰에서는 새 원격 세션을 사용할 수 있고 Decky의 로컬 음성 대화는 자동 동기화되지 않습니다.

| 선택 | 폰에서 할 일 | 처음 연결할 때 |
|---|---|---|
| OpenAI Codex | [ChatGPT 모바일의 Codex Remote](https://developers.openai.com/blog/mastering-codex-remote-for-engineering)에서 컴퓨터 추가 | Decky에 표시된 QR을 폰 카메라로 찍거나 8자리 코드를 직접 입력하세요. 2분 뒤 화면에서 사라집니다. 본인 기기에서만 사용하세요. 조직 정책에 따라 제한될 수 있습니다. |
| Claude Code | [Claude 앱의 Code](https://code.claude.com/docs/en/remote-control)에서 Decky AI Assistant 세션 선택 | 먼저 데스크톱 로그인 메뉴 5번에서 폴더를 확인해 본인이 신뢰할 경우 승인하고 /exit로 나옵니다. 이어서 원격 제어를 켤지 물으면 y를 입력하고, 연결 주소가 나오면 Ctrl+C로 끕니다. 마치지 않으면 Decky에 필요한 설정이 표시됩니다. 지원되는 구독과 기기 인증이 필요할 수 있습니다. |
| Gemini | [Antigravity 모바일의 Remote Control](https://antigravity.google/docs/remote-control/)에서 스팀덱 선택 | 일반 Gemini 채팅 앱과 다릅니다. 개인 계정 또는 허용된 조직에서 사용하세요. 별도 Business 기기 페어링 절차는 이 플러그인에서 지원하지 않습니다. |

3. 연결을 시험할 때는 먼저 “호스트명만 알려 줘”처럼 변경이 없는 요청을 하세요. 폰에서 명령과 권한을 확인하세요. 앱에 표시되는 원격 시작 상태는 폰 접속 성공을 의미하지 않습니다.
4. 사용 후 **원격 연결 종료**를 누르거나 AI를 끄세요. 이 플러그인이 켠 AI 프로그램이 메모리에서 모두 종료됩니다. 폰에서 대화를 끝내는 것만으로는 종료되지 않습니다. Codex는 공유 데몬과 업데이트 확인 프로그램을 중지하므로 다른 세션도 종료될 수 있습니다. Claude는 단일 세션, Antigravity는 로그인 세션 범위로 시작합니다. 플러그인이 비정상 종료되면 다시 시작할 때 켜 둔 연결을 찾아 **원격 연결 종료** 버튼을 표시합니다. 그래도 남아 있으면 Codex의 `codex remote-control stop` 또는 Google의 `agy remote-control stop`을 사용하세요. 비공개 시험판에서 업그레이드한 경우 Codex 경로는 아래 기존 폴더의 bin/codex입니다.

## 설치 범위와 개인정보

- 연결 QR은 스팀덱 안에서 만들며 코드를 외부로 보내지 않습니다.
- 기본 경로는 `~/.local/share/decky-ai-assistant`입니다. 기존 `~/.local/share/decky-codex-ai`만 있으면 그대로 재사용합니다. tasks/는 공용 작업 폴더입니다. 다른 AI도 접근할 수 있으므로 개인 문서나 비밀 키를 넣지 마세요.
- 로컬 음성 인식은 [whisper.cpp small Q5](https://huggingface.co/ggerganov/whisper.cpp)와 pywhispercpp를 사용합니다. 녹음은 메모리에서 처리합니다. 전송한 텍스트와 AI가 작업에 사용하는 정보는 해당 서비스에서 처리하며 각 CLI가 대화나 로그를 저장할 수 있습니다.
- 셸 스크립트는 실행한 항목만 다운로드합니다. [Codex](https://github.com/openai/codex/releases/tag/rust-v0.180.0), [Claude Code](https://code.claude.com/docs/en/setup), [Antigravity CLI](https://antigravity.google/docs/install/)는 각 공급자의 배포·사용 조건을 따릅니다. SteamOS Python 3.14 및 Konsole 기준입니다. CLI 버전 변경과 SteamOS 업데이트에 따라 재설치가 필요할 수 있습니다.
- 설치 ZIP에는 계정, 토큰, CLI 바이너리, 모델이 없습니다. 각 CLI가 자기 인증을 관리합니다. 데스크톱에서 로그인하면 키링을 사용할 수 있습니다. Google은 기존 SSH 로그인 프로필도 조회합니다. 로그인 버튼은 비밀번호를 수집하지 않습니다.
- 플러그인 제거 전에 원격 연결을 종료하세요. 제거만으로 CLI나 계정 연결이 지워지지 않습니다. 공유 기기라면 각 CLI에서 로그아웃하고 휴대폰의 연결된 기기 목록도 점검하세요. 작업 폴더를 삭제하기 전에 백업하세요.

## Build & test

Use Node.js 22+, npm, Python 3 and zip. Install locked dependencies, run offline tests, then package the plugin.

```sh
npm ci
npm test
npm run build
python3 package.py
```

The original project code is MIT. Bundled @decky/api and @decky/ui remain LGPL-2.1. Corresponding library source is included in the release's Decky-libraries.zip. To relink, replace either package under node_modules/@decky with a compatible version, rebuild and repackage. React is provided by Steam. This project is independent of Valve, Decky, OpenAI, Anthropic and Google.
