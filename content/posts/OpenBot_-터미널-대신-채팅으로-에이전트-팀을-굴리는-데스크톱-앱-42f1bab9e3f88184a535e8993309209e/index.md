---
title: "OpenBot: 터미널 대신 채팅으로 에이전트 팀을 굴리는 데스크톱 앱"
date: 2026-12-07T00:00:00.000Z
draft: false
tags: ["AI","agent","harness"]
series: ["AI Harness"]
description: "OpenBot은 여러 AI 에이전트를 채팅과 채널 중심으로 관리하는 데스크톱 앱으로, 에이전트별 작업공간과 기록을 로컬에 보관하고 서로 작업을 넘길 수 있습니다. 기존 ChatGPT·Claude·Gemini·Grok 요금제나 API 키를 연결해 사용할 수 있으며, 터미널보다 대화형으로 에이전트를 지휘하고 싶을 때 적합합니다."
featured_image: "https://cybecho.github.io/covers/post500-diagram.webp"
notion_id: "42f1bab9-e3f8-8184-a535-e8993309209e"
---

# OpenBot: 터미널 대신 채팅으로 에이전트 팀을 굴리는 데스크톱 앱

> **Summary**
> OpenBot은 여러 AI 에이전트를 채팅과 채널 중심으로 관리하는 데스크톱 앱으로, 에이전트별 작업공간과 기록을 로컬에 보관하고 서로 작업을 넘길 수 있습니다. 기존 ChatGPT·Claude·Gemini·Grok 요금제나 API 키를 연결해 사용할 수 있으며, 터미널보다 대화형으로 에이전트를 지휘하고 싶을 때 적합합니다.

---

**3줄 요약**

- OpenBot은 내 컴퓨터에서 여러 AI 에이전트를 팀처럼 굴리는 데스크톱 앱입니다.
- Orca와 Herdr가 터미널·워크트리 중심이라면, OpenBot은 채팅과 채널 중심입니다.
- 이미 내는 ChatGPT·Claude·Gemini·Grok 요금제를 그대로 쓰는 점이 핵심입니다!
![Image](<https://cybecho.github.io/covers/post500-diagram.webp>)

에이전트를 여러 개 돌리다 보면 터미널 탭이 화면을 가득 채웁니다. 누가 일하고 있고 누가 멈췄는지 확인하는 일만으로도 피곤해지지 않으십니까? 원본 글은 Orca나 Herdr를 쓰는 사람 중 조금 더 채팅에 가깝고 쉬운 인터페이스를 원하는 사람에게 OpenBot을 권했습니다. 브라우저·컴퓨터 사용 연동이 번거롭다는 불만도 함께 언급했습니다.

## Orca·Herdr와 무엇이 다를까요?

Orca는 Claude Code, Codex 같은 CLI 에이전트를 각자의 Git 워크트리에 넣어 나란히 돌리는 에이전트 IDE에 가깝습니다. Herdr는 터미널 안에서 여러 코딩 에이전트를 패인으로 띄우고, 작업 중인지 입력 대기 중인지 사이드바로 보여주는 터미널 멀티플렉서입니다. 둘 다 개발자 작업 흐름에 단단히 붙어 있습니다.

OpenBot은 방향이 조금 다릅니다. 공식 설명에 따르면 macOS, Windows, Linux용 데스크톱 앱이며, 에이전트마다 작업공간과 스레드와 기록이 따로 남습니다. 공급자를 바꾸거나 앱을 다시 시작해도 그 기록이 유지됩니다. 에이전트끼리 일을 넘길 수 있고, Slack, Discord, Telegram에서도 답하게 할 수 있습니다. 대화와 파일과 작업공간은 내 컴퓨터에 남는 구조입니다.

```mermaid
flowchart LR
    A[Orca 워크트리 병렬 실행] --> D[개발 작업 중심]
    B[Herdr 터미널 패인 관리] --> D
    C[OpenBot 채팅과 채널] --> E[팀 대화 중심]
    E --> F[내 컴퓨터에 기록 보관]
```

## 요금제는 또 사야 할까요?

OpenBot 자체는 모델을 팔지 않습니다. ChatGPT 요금제는 Codex로, Claude 요금제는 Claude Code로, Gemini와 Grok도 각자의 계정이나 API 키로 연결합니다. Cursor, GitHub Copilot, OpenCode 등도 공식 목록에 들어 있습니다. 앱은 비상업적 사용에 무료라고 안내되어 있고, 소스는 공개되어 있지만 라이선스는 PolyForm Noncommercial 1.0.0이라 일반적인 오픈소스와는 다릅니다!

원본 글쓴이는 커스터마이징하던 도구를 버렸고 개발 도구와 브라우저 도구, 그록봇 등을 대체할 수 있다고 주장했습니다. 다만 그 부분은 개인 사용 후기 수준으로 보는 편이 정확합니다. 공식 사이트는 [https://openbot.run/guides/openbot-101](https://openbot.run/guides/openbot-101) 입니다. 터미널이 익숙하면 Herdr가, 채팅으로 팀처럼 지시하고 싶으면 OpenBot이 더 편할 수 있습니다!

```mermaid
flowchart TD
    A[기존 요금제 연결] --> B[에이전트별 작업공간]
    B --> C[채널에서 일 넘기기]
    C --> D[메신저에서도 답변]
```

결론은 단순합니다. 에이전트를 코드 패인이 아니라 대화 상대처럼 다루고 싶다면 OpenBot을 시험해 볼 만합니다!

GitHub 링크 : [https://github.com/nightly-labs/openbot](https://github.com/nightly-labs/openbot)

원본 링크 : [https://www.threads.com/share/_y75d1qeC](https://www.threads.com/share/_y75d1qeC)

