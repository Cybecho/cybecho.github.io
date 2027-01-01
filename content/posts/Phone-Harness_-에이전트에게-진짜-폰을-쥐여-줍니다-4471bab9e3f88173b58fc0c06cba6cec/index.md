---
title: "Phone Harness: 에이전트에게 진짜 폰을 쥐여 줍니다"
date: 2026-12-31T00:00:00.000Z
draft: false
tags: ["AI","agent","phone-automation"]
series: ["AI Harness"]
description: "미러링과 디버깅 연결로 에이전트가 진짜 폰 앱을 조작하는 구조와 한계를 정리했습니다."
featured_image: "https://cybecho.github.io/covers/post655-diagram.webp"
notion_id: "4471bab9-e3f8-8173-b58f-c0c06cba6cec"
---

# Phone Harness: 에이전트에게 진짜 폰을 쥐여 줍니다

> **Summary**
> 미러링과 디버깅 연결로 에이전트가 진짜 폰 앱을 조작하는 구조와 한계를 정리했습니다.

---

**3줄 요약**

- Phone Harness는 에이전트가 진짜 아이폰과 안드로이드를 화면 보고 탭하고 스와이프하며 조작하게 합니다.
- 탈옥도 폰에 앱 설치도 없습니다. 아이폰은 미러링 창을 읽고, 안드로이드는 디버깅 연결로 조작합니다!
- API가 없는 앱 전용 서비스를 에이전트에게 여는 우회로입니다.
![Image](<https://cybecho.github.io/covers/post655-diagram.webp>)

GitHub 저장소: [https://github.com/phone-harness/phone-harness](https://github.com/phone-harness/phone-harness)

배달 앱처럼 PC 웹에 주문 페이지가 없는 서비스는 웹 에이전트로 닿을 수 없습니다. 그렇다면 폰 앱을 직접 조작하면 어떨까요? Phone Harness는 그 발상을 오픈소스로 구현했습니다. 별 약 8천 개, MIT 라이선스입니다!

## 어떻게 조작할까요?

아이폰은 맥의 아이폰 미러링 창을 캡처해 화면 텍스트를 읽고, 입력 이벤트로 탭과 타이핑을 넣습니다. macOS 15 이상과 iOS 18 이상이 필요하고, 접근성과 화면 기록 권한을 줘야 합니다. 안드로이드는 디버깅 연결로 스크린샷과 입력을 주고받으며, 접근성 트리로 텍스트를 읽습니다.

붙는 방식도 여러 가지입니다. 명령줄 도구로 직접 쓸 수도 있고, MCP 엔드포인트로 에이전트에 연결할 수도 있습니다. 클라우드 기기를 빌려 쓰는 방식도 있어서, 책상 위에 폰이 없어도 시작할 수 있습니다. 다만 MCP는 현재 클라우드 기기만 지원합니다. 내 폰을 직접 연결하는 방식은 명령줄 도구 쪽이 중심이라, 에이전트 환경에 따라 붙이는 방법이 달라집니다. 이 차이를 모르고 시작하면 연결 단계에서 막히기 쉽습니다.

```mermaid
flowchart LR
    A["AI 에이전트"] --> B["화면 텍스트 읽기"]
    B --> C["탭과 스와이프와 타이핑"]
    C --> D["진짜 폰 앱 실행"]
    D --> B
```

## 한계는 무엇일까요?

화면 텍스트 읽기는 글자는 보지만 아이콘은 못 봅니다. 이름표 없는 버튼은 스크린샷과 비전 모델이 필요합니다. 멀티터치도, 카메라도, 얼굴 인증 흐름도 없습니다. 폰 잠금 해제는 결국 사람이 해야 합니다!

그래도 벽 하나는 확실히 사라집니다. 앱 전용 서비스는 이제 에이전트에게 닫힌 방이 아닙니다. 공기계를 전용 폰으로 만드는 방식과 같은 방향이고, 차이는 아이폰 지원과 클라우드 기기 대여까지 붙어 있다는 점입니다. 에이전트에게 전용 기기를 나눠 주는 패턴이 표준이 되어 가고 있습니다!

원본 링크: [https://github.com/phone-harness/phone-harness](https://github.com/phone-harness/phone-harness)

