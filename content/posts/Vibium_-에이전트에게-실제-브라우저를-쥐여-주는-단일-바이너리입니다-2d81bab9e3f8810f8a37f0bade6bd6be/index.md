---
title: "Vibium: 에이전트에게 실제 브라우저를 쥐여 주는 단일 바이너리입니다"
date: 2025-12-29T00:00:00.000Z
draft: false
tags: ["AI","agent","browser-automation"]
series: ["AI Harness"]
description: "Vibium은 AI 에이전트와 인간이 실제 브라우저를 이동·클릭·폼 입력·텍스트 추출·스크린샷·세션 기록까지 운전하게 하는 브라우저 자동화 도구로, 약 10MB 단일 바이너리와 WebDriver BiDi 표준, CLI·MCP·JS·TS·Python·Java 클라이언트가 핵심입니다. 저장 당시 기본 기능과 현재 확장 기능은 구분해서 확인해야 합니다."
featured_image: "https://cybecho.github.io/covers/post478-diagram.webp"
notion_id: "2d81bab9-e3f8-810f-8a37-f0bade6bd6be"
---

# Vibium: 에이전트에게 실제 브라우저를 쥐여 주는 단일 바이너리입니다

> **Summary**
> Vibium은 AI 에이전트와 인간이 실제 브라우저를 이동·클릭·폼 입력·텍스트 추출·스크린샷·세션 기록까지 운전하게 하는 브라우저 자동화 도구로, 약 10MB 단일 바이너리와 WebDriver BiDi 표준, CLI·MCP·JS·TS·Python·Java 클라이언트가 핵심입니다. 저장 당시 기본 기능과 현재 확장 기능은 구분해서 확인해야 합니다.

---

- Vibium은 AI 에이전트와 인간이 실제 브라우저를 직접 운전하게 해 주는 브라우저 자동화 도구입니다.
- 이동, 폼 입력, 클릭, 텍스트 추출, 스크린샷, 세션 기록을 하나의 도구 모음으로 묶었습니다.
- 약 10MB 단일 바이너리와 WebDriver BiDi 표준이 핵심이며, 저장 당시 기능과 현재 확장 기능은 구분해서 봐야 합니다.
![Image](<https://cybecho.github.io/covers/post478-diagram.webp>)

에이전트에게 웹 작업을 맡겼는데, 정작 화면에서 무슨 일이 일어나는지 확인할 방법이 없어 답답했던 적 있으시죠? Vibium은 그 빈틈을 겨냥했습니다. 에이전트나 스크립트가 실제 브라우저를 열고 페이지를 이동하고, 폼을 채우고, 버튼을 누르고, 텍스트를 뽑고, 스크린샷을 찍고, 세션을 기록할 수 있게 했습니다. 스킬로 설치하면 에이전트가 이 도구 모음을 그대로 얻는 구조입니다!

🎥 [동영상 보기](https://www.youtube.com/watch?v=rxykGnFAiWE)

## 왜 실제 브라우저를 쥐여 줘야 할까요?

웹은 문서가 아니라 상태가 계속 바뀌는 화면입니다. 클릭 한 번에 폼이 열리고, 입력값에 따라 다음 단계가 달라집니다. 그래서 에이전트에게는 추측이 아니라 직접 보고 누르는 손이 필요합니다! Vibium은 Chrome for Testing을 자동으로 내려받아 그 손을 준비합니다. 사람이 쓰는 브라우저와 같은 화면을 에이전트가 운전하니, 결과를 눈으로 검증하기도 쉬워졌습니다.

```mermaid
flowchart LR
    A[에이전트 또는 스크립트] --> B[Vibium 도구 모음]
    B --> C[실제 브라우저]
    C --> D[이동과 클릭]
    C --> E[폼 입력과 텍스트 추출]
    C --> F[스크린샷과 세션 기록]
```

## 표준 위에 올리면 무엇이 달라질까요?

Vibium은 특정 업체의 디버깅 방식이 아니라 WebDriver BiDi 표준 위에 서 있습니다. 약 10MB 단일 바이너리 하나로 Linux, macOS, Windows를 지원하고, CLI와 MCP, JS·TS, Python, Java 클라이언트로 같은 브라우저를 다룰 수 있습니다. 진입점이 여러 개여도 중심은 하나라는 점이 깔끔합니다!

```mermaid
flowchart TD
    A[CLI] --> E[Vibium 단일 바이너리]
    B[MCP] --> E
    C[JS와 TS 클라이언트] --> E
    D[Python과 Java 클라이언트] --> E
    E --> F[WebDriver BiDi]
    F --> G[실제 브라우저]
```

다만 저장 당시 확인한 기본 기능과, 이후 문서에 등장한 목표 실행이나 결과 검증 같은 확장 기능은 같은 시점의 사실로 섞으면 안 됩니다. 지금 쓰려면 현재 문서에서 지원 범위를 다시 확인하는 편이 안전합니다! 결론은 분명합니다. Vibium의 가치는 에이전트에게 웹을 읽히는 데서 그치지 않고, 실제 브라우저를 운전하고 기록까지 남기게 한다는 데 있습니다.

