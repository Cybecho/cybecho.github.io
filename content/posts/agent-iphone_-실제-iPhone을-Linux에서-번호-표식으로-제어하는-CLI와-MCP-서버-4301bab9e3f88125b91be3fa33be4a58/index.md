---
title: "agent-iphone: 실제 iPhone을 Linux에서 번호 표식으로 제어하는 CLI와 MCP 서버"
date: 2026-12-08T00:00:00.000Z
draft: false
tags: ["agent","phone-automation","mcp"]
series: ["AI Harness"]
description: "agent-iphone permite controlar iPhones reales desde Linux, macOS o Windows mediante CLI y MCP, usando marcas numeradas para identificar elementos en pantalla y evitar estimar coordenadas. Ofrece conexión USB o Wi-Fi, funciona sin jailbreak ni hardware adicional y prioriza la seguridad con controles de solo lectura, permisos explícitos e intervención humana en autenticaciones y operaciones financieras."
featured_image: "https://cybecho.github.io/covers/post504-diagram.webp"
notion_id: "4301bab9-e3f8-8125-b91b-e3fa33be4a58"
---

# agent-iphone: 실제 iPhone을 Linux에서 번호 표식으로 제어하는 CLI와 MCP 서버

> **Summary**
> agent-iphone permite controlar iPhones reales desde Linux, macOS o Windows mediante CLI y MCP, usando marcas numeradas para identificar elementos en pantalla y evitar estimar coordenadas. Ofrece conexión USB o Wi-Fi, funciona sin jailbreak ni hardware adicional y prioriza la seguridad con controles de solo lectura, permisos explícitos e intervención humana en autenticaciones y operaciones financieras.

---

**3줄 요약**

- 실제 iPhone을 Linux에서 USB나 Wi-Fi로 제어하는 CLI와 MCP 서버가 공개됐습니다.
- 화면 요소를 번호 표식으로 바꿔 에이전트가 좌표 추측 없이 탭하게 합니다.
- 기본값은 읽기 전용이고 인증과 금융 동작에는 사람 개입 장치가 있습니다!
![Image](<https://cybecho.github.io/covers/post504-diagram.webp>)

AI 에이전트에게 실제 폰을 맡기려면 보통 Mac과 Xcode, 개발자 계정부터 떠오르지 않으신가요? 이 프로젝트는 그 전제를 정면으로 부정합니다. iOS 27 이상 실제 iPhone이나 iPad를 Linux, macOS, Windows에서 USB 또는 루트 없는 Wi-Fi CoreDevice 연결로 제어한다고 소개합니다. 탈옥도, WebDriverAgent도, 추가 하드웨어도 필요 없다고 명시합니다!

## 화면을 어떻게 읽고 누를까요?

핵심은 Set-of-Mark 방식입니다. 로컬 OCR과 비전 파이프라인에 접근성 정보를 결합해 텍스트와 아이콘, 유리 질감 컨트롤까지 `0001`부터 이어지는 번호 표식으로 바꿉니다. 에이전트는 좌표를 추측하는 대신 `@e1` 같은 표적을 지정해 탭합니다. 작고 빠른 모델도 복잡한 모바일 화면을 다룰 수 있게 하려는 설계입니다!

연결 쪽에서는 사용자 공간 CoreDevice 터널로 화면 캡처와 터치, 키보드 입력을 처리하고, 한글을 포함한 유니코드 붙여넣기 입력도 지원한다고 합니다. 설치는 [crates.io](http://crates.io/)에서 `cargo install agent-iphone`으로 하며, 폰이 없어도 `--mock` 관찰 모드로 먼저 시험할 수 있습니다.

```mermaid
flowchart LR
    A[USB 또는 Wi-Fi 연결] --> B[화면 캡처와 접근성 수집]
    B --> C[OCR과 비전으로 요소 인식]
    C --> D[번호 표식으로 변환]
    D --> E[표적 지정 탭과 입력]
```

## 실제 개인 폰에 맡겨도 될까요?

README가 강조하는 것은 안전장치입니다. 기본값은 읽기 전용이고, 제어는 명시적으로 허용해야 합니다. Face ID나 PIN, 2단계 인증이 나오면 `wait-auth`로 사람에게 넘기고, 수신 전화와 푸시 배너, 금융 동작에는 별도 게이트를 둡니다. `pause`와 `resume`으로 사람이 즉시 개입할 수도 있습니다!

인터페이스는 CLI와 MCP 서버 두 가지라 Claude Code, Codex, Cursor 같은 도구나 평범한 셸 스크립트에서 바로 쓸 수 있습니다. 다만 주의할 점이 있습니다. [crates.io](http://crates.io/) 배포는 살아 있지만 공개 소스 릴리스는 곧 공개 예정이라고 적혀 있고, 저장소에는 현재 README와 문서만 있으며 라이선스도 확인되지 않았습니다.

```mermaid
flowchart TD
    A[기본 읽기 전용] --> B[제어 명시 허용]
    B --> C[인증 화면에서 사람에게 인계]
    B --> D[금융 동작 게이트]
    B --> E[일시정지로 즉시 개입]
```

그래서 지금 단계에서는 오픈소스로 단정하기보다, 배포된 바이너리와 문서로 검증할 수 있는 프로젝트로 보는 편이 정확합니다. 에뮬레이터가 아닌 실기기를 에이전트 표면으로 삼았다는 점 자체가 이 공개의 핵심입니다!

GitHub 링크 : [https://github.com/minpeter/agent-iphone](https://github.com/minpeter/agent-iphone)

원본 링크 : [https://www.threads.com/share/BAMuP0o05g](https://www.threads.com/share/BAMuP0o05g)

