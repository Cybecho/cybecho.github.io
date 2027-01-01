---
title: "terminal-mac: 에이전트에게 전용 Mac을 줍니다"
date: 2026-12-31T00:00:00.000Z
draft: false
tags: ["AI","agent","MAC"]
series: ["AI Harness"]
description: "가상 Mac 게스트 안에서만 에이전트가 컴퓨터를 쓰게 격리하는 구조와 요구 조건을 정리했습니다."
featured_image: "https://cybecho.github.io/covers/post656-diagram.webp"
notion_id: "4471bab9-e3f8-810d-a8d4-e9335967eb88"
---

# terminal-mac: 에이전트에게 전용 Mac을 줍니다

> **Summary**
> 가상 Mac 게스트 안에서만 에이전트가 컴퓨터를 쓰게 격리하는 구조와 요구 조건을 정리했습니다.

---

**3줄 요약**

- terminal-mac은 터미널 안에서 macOS 전체를 가상 머신으로 띄워, 에이전트가 그 안에서만 컴퓨터를 씁니다.
- 내 Mac의 포인터와 키보드와 클립보드와 로그인 세션에는 닿지 않습니다!
- MCP 도구와 관찰하고 행동하고 검증하는 스킬이 함께 제공됩니다.
![Image](<https://cybecho.github.io/covers/post656-diagram.webp>)

GitHub 저장소: [https://github.com/govijr/terminal-mac](https://github.com/govijr/terminal-mac)

에이전트에게 컴퓨터 조작을 맡기면 내 화면까지 같이 움직입니다. 작업 중에 마우스가 제멋대로 움직이는 경험, 해 보셨죠? terminal-mac은 에이전트 전용 Mac을 따로 만들어 이 문제를 끊습니다. 내 데스크톱은 그대로 두고, 에이전트는 자기 방에서 일합니다!

## 어떻게 격리할까요?

애플 가상화 프레임워크 위에 실제 macOS 게스트를 부팅합니다. 게스트 안의 헬퍼 앱이 화면을 캡처하고 입력 이벤트를 넣으며, 그 화면이 터미널 그래픽 프로토콜로 스트리밍됩니다. 게스트는 별도 Mac이라 자기 앱과 파일과 계정과 권한을 갖고, 호스트의 로그인 세션을 물려받지 않습니다.

에이전트는 스크린샷, 클릭, 드래그, 스크롤, 타이핑 같은 MCP 도구로 게스트만 조작합니다. 관찰하고 행동하고 검증하는 순서를 가르치는 스킬도 함께 설치됩니다. 게스트가 로그인 화면에 있으면 도구가 그 사실을 알려서, 사람에게 로그인을 요청할 수 있습니다.

```mermaid
flowchart LR
    A["AI 에이전트"] --> B["MCP 도구"]
    B --> C["가상 Mac 게스트"]
    C --> D["게스트 안 헬퍼 앱"]
    D --> E["화면 캡처와 입력"]
    E --> A
```

## 무엇을 감수해야 할까요?

애플 실리콘 Mac과 macOS 14 이상이 필요하고, 게스트 디스크는 기본 64GiB 논리 크기로 잡힙니다. 첫 실행에는 macOS 이미지를 내려받는 시간이 듭니다. 게스트 계정 설정은 안내형이라 무인 설치가 아니고, 릴리스는 공증 없는 자체 서명입니다. 초기 릴리스 후보 단계라는 점도 감안해야 합니다!

네트워크도 기본은 NAT라 게스트가 호스트와 로컬 네트워크 서비스에 닿을 수 있습니다. 적대적 코드를 가두는 하드닝 샌드박스는 아닙니다. 격리의 목적은 보안 경계가 아니라 작업 공간 분리입니다.

폰을 에이전트에게 넘기는 방식과 같은 방향의 Mac 버전입니다. 에이전트마다 전용 기기를 격리해 나눠 주는 패턴이 여기서도 확인됩니다!

원본 링크: [https://github.com/govijr/terminal-mac](https://github.com/govijr/terminal-mac)

