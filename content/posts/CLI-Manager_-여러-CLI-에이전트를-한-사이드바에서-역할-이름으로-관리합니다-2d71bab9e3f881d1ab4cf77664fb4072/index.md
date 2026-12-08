---
title: "CLI Manager: 여러 CLI 에이전트를 한 사이드바에서 역할 이름으로 관리합니다"
date: 2025-12-29T00:00:00.000Z
draft: false
tags: ["AI","agent","Util"]
series: ["Dev Environment"]
description: "CLI Manager는 Claude Code, Codex CLI, Gemini CLI와 일반 셸을 프로젝트와 역할별 세션으로 정리하고, Git worktree·에디터 전환·터미널 템플릿을 지원하는 macOS 앱입니다. 로컬 AI Control API는 기본적으로 꺼져 있으며, 켜면 다른 에이전트나 스크립트가 보이는 터미널 세션을 열고 프롬프트를 보내거나 화면을 읽을 수 있습니다. 여러 CLI 에이전트의 세션 관리가 주된 장점이며, macOS 전용이고 라이선스 조건은 공식 배포처에서 확인해야 합니다."
featured_image: "https://cybecho.github.io/covers/post477-diagram.webp"
notion_id: "2d71bab9-e3f8-81d1-ab4c-f77664fb4072"
---

# CLI Manager: 여러 CLI 에이전트를 한 사이드바에서 역할 이름으로 관리합니다

> **Summary**
> CLI Manager는 Claude Code, Codex CLI, Gemini CLI와 일반 셸을 프로젝트와 역할별 세션으로 정리하고, Git worktree·에디터 전환·터미널 템플릿을 지원하는 macOS 앱입니다. 로컬 AI Control API는 기본적으로 꺼져 있으며, 켜면 다른 에이전트나 스크립트가 보이는 터미널 세션을 열고 프롬프트를 보내거나 화면을 읽을 수 있습니다. 여러 CLI 에이전트의 세션 관리가 주된 장점이며, macOS 전용이고 라이선스 조건은 공식 배포처에서 확인해야 합니다.

---

- CLI Manager는 Claude Code, Codex CLI, Gemini CLI와 일반 셸을 한 사이드바에서 관리하는 macOS 앱입니다.
- 프로젝트 폴더와 역할 이름으로 세션을 나누고, Git worktree와 에디터 전환, 터미널 템플릿을 다룹니다.
- 로컬 AI Control API를 켜면 다른 에이전트나 스크립트가 보이는 터미널 세션을 열고 화면을 읽을 수 있습니다.
![Image](<https://cybecho.github.io/covers/post477-diagram.webp>)

코딩 에이전트를 두세 개 번갈아 쓰다 보면 터미널 창이 프로젝트마다 흩어집니다. 어느 창이 어느 폴더에서 무슨 역할을 맡았는지 찾는 데 시간이 새고, worktree를 바꿀 때마다 세션을 다시 여는 일도 반복됩니다. CLI Manager는 이 흩어짐을 한 화면으로 모으려는 도구입니다. 창을 찾는 시간이 작업 시간보다 길어진 적 있으시죠?

🎥 [동영상 보기](https://www.youtube.com/watch?v=gfXLRZ-czE4)

## 사이드바 하나로 무엇이 정리될까요?

세션은 프로젝트 폴더로 묶이고 역할 이름으로 구분됩니다. 기획을 맡은 에이전트와 구현을 맡은 에이전트, 검증을 맡은 셸을 이름만 보고 찾을 수 있습니다. Git worktree를 작업 단위로 다루고, 쓰던 에디터로 바로 전환하며, 자주 쓰는 터미널 구성을 템플릿으로 다시 여는 흐름도 지원합니다!

중요한 점은 이 앱이 모델을 대신 돌리는 에이전트가 아니라는 것입니다. 이미 설치된 CLI들을 실행하고 정리하는 작업 공간에 가깝습니다. 구독과 계정은 각 CLI의 것을 그대로 쓰므로, 도구를 바꾸는 부담이 상대적으로 작습니다.

```mermaid
flowchart LR
    A[프로젝트 폴더] --> B[역할 이름 세션]
    B --> C[Claude Code]
    B --> D[Codex CLI]
    B --> E[Gemini CLI]
    B --> F[일반 셸]
    C --> G[Git worktree]
    D --> G
    E --> G
    F --> G
```

## 에이전트가 에이전트를 여는 구조는 안전한가요?

일부 자료는 로컬 토큰으로 보호되는 AI Control API를 설명합니다. REST와 MCP를 제공하되 기본값은 꺼짐이고, 켰을 때만 다른 에이전트나 스크립트가 보이는 터미널 세션을 열고 프롬프트를 보내고 화면을 읽을 수 있습니다. 숨은 큐가 아니라 눈앞의 터미널에서 움직인다는 점이 감독 가능성을 남깁니다!

한계도 분명합니다. macOS 전용이라 Windows와 Linux에서는 쓸 수 없습니다. 무료로 내려받는 앱으로 소개되고 오픈소스라는 자료가 많지만, 라이선스 표기가 자료마다 엇갈리므로 설치 전에 공식 배포처에서 현재 조건을 확인하는 편이 안전합니다!

```mermaid
flowchart TD
    A[AI Control API 기본 꺼짐] --> B[사용자가 명시적으로 켬]
    B --> C[로컬 토큰 확인]
    C --> D[보이는 터미널 세션 열기]
    D --> E[프롬프트 전송]
    E --> F[화면 읽기]
    F --> G[사용자 감독과 중단]
```

CLI Manager의 매력은 새 모델이 아니라 자리 정리입니다. 여러 에이전트를 쓰는 사람에게 병목은 지능보다 세션 관리일 때가 많고, 그 병목을 정면으로 다루는 도구입니다!

