---
title: "CC Switch: 코딩 도구 설정을 한 앱에서 원클릭으로 바꿉니다"
date: 2026-12-11T00:00:00.000Z
draft: false
tags: ["coding","Util","AI"]
series: ["Dev Environment"]
description: "CC Switch는 Claude Code, Codex, Gemini CLI 등 여러 코딩 도구의 API 제공자, MCP, Skills, 프롬프트 설정을 한 앱에서 관리하고 원클릭으로 전환하는 데스크톱 앱입니다. 설정 파일을 직접 편집하는 수고를 줄여 주며, 사용 전 공식 배포 경로와 API 키 저장 방식, 백업·복구 방법을 확인하는 것이 좋습니다."
featured_image: "image_0db450be8a64c0966c6fd352.webp"
notion_id: "4321bab9-e3f8-8123-990d-fdb1f5e0218e"
---

# CC Switch: 코딩 도구 설정을 한 앱에서 원클릭으로 바꿉니다

> **Summary**
> CC Switch는 Claude Code, Codex, Gemini CLI 등 여러 코딩 도구의 API 제공자, MCP, Skills, 프롬프트 설정을 한 앱에서 관리하고 원클릭으로 전환하는 데스크톱 앱입니다. 설정 파일을 직접 편집하는 수고를 줄여 주며, 사용 전 공식 배포 경로와 API 키 저장 방식, 백업·복구 방법을 확인하는 것이 좋습니다.

---

**3줄 요약**

- CC Switch는 여러 코딩 도구의 설정을 한 앱에서 관리하는 데스크톱 앱입니다.
- API 제공자는 원클릭으로 바꾸고 MCP와 Skills, 프롬프트도 한곳에서 다룹니다.
- 설정 파일을 손으로 열어 고칠 일이 줄어드는 것이 핵심입니다!
![Image](image_0db450be8a64c0966c6fd352.webp)

GitHub 저장소: [https://github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)

코딩 도구 설정을 파일로 직접 고친 적 있으시죠? 도구마다 설정 형식이 달라서 제공자를 바꿀 때마다 파일을 뒤지는 일이 반복됩니다. 이 앱은 그 작업을 한 화면으로 모으는 도구입니다!

## 무엇을 한곳에서 관리할까요?

`README.md` 기준으로 Claude Code와 Claude Desktop, Codex, Gemini CLI, OpenCode 등 여러 코딩 도구를 한 앱에서 관리합니다. API 제공자는 원클릭으로 바꾸고 MCP와 Skills, 프롬프트도 한곳에서 다뤄 JSON과 TOML, YAML 파일을 직접 열어 고칠 일이 줄어듭니다. Rust와 Tauri 기반 데스크톱 앱이며 윈도우와 macOS, 리눅스를 지원합니다. 소개 게시물 기준 스타는 160,355개였습니다. 도구 여러 개를 오가며 제공자를 자주 바꾸는 사람에게 맞는 도구입니다!

```mermaid
flowchart LR
    A[여러 코딩 도구] --> B[CC Switch 한 앱]
    B --> C[API 제공자 원클릭 전환]
    B --> D[MCP와 Skills 관리]
    B --> E[프롬프트 관리]
```

## 쓰기 전에 무엇을 확인할까요?

설정 관리 앱은 API 키와 제공자 정보를 한곳에 모으는 만큼, 그 앱 자체의 신뢰도가 중요합니다. 공식 웹사이트와 저장소 릴리스 경로를 확인하고, 키가 어디에 저장되는지 살펴보는 순서가 안전합니다. 한국어 README도 제공되니 설치 전에 읽어 볼 만합니다. 설정 파일을 손으로 고치는 방식이 불편했던 사람이라면, 한 번 써 보고 자기 워크플로에 맞는지 판단하면 됩니다!

```mermaid
flowchart TD
    A[공식 경로 확인] --> B[키 저장 방식 점검]
    B --> C[앱 설치]
    C --> D[제공자 전환 시험]
    D --> E[워크플로 적합 판단]
```

제공자를 자주 바꾸는 사람일수록 전환 기록이 한곳에 남는 이점이 큽니다. 어떤 도구에서 어떤 제공자를 쓰는지 한눈에 보이면, 비용과 속도, 품질 비교도 쉬워집니다. 다만 설정이 한곳에 모이는 만큼 백업과 복구 방법도 함께 확인해 두는 편이 좋습니다. 이 기준을 먼저 세워 두면 다음 판단이 훨씬 빨라집니다.

설정 파일과의 씨름을 줄이는 것이 코딩 도구 운영의 첫걸음입니다!

원본 링크 : [https://www.threads.com/share/_lA9NNDVH](https://www.threads.com/share/_lA9NNDVH)

