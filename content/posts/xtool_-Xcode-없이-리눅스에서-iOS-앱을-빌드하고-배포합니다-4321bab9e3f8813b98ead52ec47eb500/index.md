---
title: "xtool: Xcode 없이 리눅스에서 iOS 앱을 빌드하고 배포합니다"
date: 2026-12-11T00:00:00.000Z
draft: false
tags: ["coding","Util","Other"]
series: ["Dev Environment"]
description: "SwiftPM 패키지를 iOS 앱으로 빌드하고 서명·설치까지 하는 크로스플랫폼 Xcode 대체 도구 xtool을 정리했습니다. 2.0 베타의 핫 리로딩과 Xcode 프로젝트 빌드, macOS 앱 컴파일 지원도 README 기준으로 확인했습니다."
featured_image: "https://cybecho.github.io/covers/post524-diagram.webp"
notion_id: "4321bab9-e3f8-813b-98ea-d52ec47eb500"
---

# xtool: Xcode 없이 리눅스에서 iOS 앱을 빌드하고 배포합니다

> **Summary**
> SwiftPM 패키지를 iOS 앱으로 빌드하고 서명·설치까지 하는 크로스플랫폼 Xcode 대체 도구 xtool을 정리했습니다. 2.0 베타의 핫 리로딩과 Xcode 프로젝트 빌드, macOS 앱 컴파일 지원도 README 기준으로 확인했습니다.

---

**3줄 요약**

- xtool은 리눅스와 윈도우, macOS에서 SwiftPM으로 iOS 앱을 빌드하고 배포하는 Xcode 대체 도구입니다.
- SwiftPM 패키지 빌드, 앱 서명과 설치, Apple Developer Services 연동을 명령줄에서 처리합니다.
- 2.0 베타에서는 핫 리로딩과 Xcode 프로젝트 빌드, macOS 앱 컴파일이 추가됐습니다!
![Image](<https://cybecho.github.io/covers/post524-diagram.webp>)

GitHub 저장소: [https://github.com/xtool-org/xtool](https://github.com/xtool-org/xtool)

iOS 앱 하나 만들려면 맥부터 사야 한다는 말이 익숙하시죠? 개발 환경이 리눅스나 윈도우인데 아이폰 앱만 따로 막히는 상황이 그렇습니다. 이 도구는 그 전제를 오픈 스탠다드로 다시 짜 보려는 시도입니다!

## Xcode 없이 어디까지 될까요?

`README.md` 기준으로 xtool은 크로스플랫폼 환경에서 Xcode 기능을 재현합니다. SwiftPM 패키지를 iOS 앱으로 빌드하고, 서명해서 기기에 설치하며, Apple Developer Services와 프로그래밍 방식으로 상호작용합니다. 시작 절차는 설치 가이드를 따라 도구를 깔고 튜토리얼로 첫 앱을 만드는 순서입니다. 명령줄에는 설정과 인증, Darwin Swift SDK 관리 같은 구성 명령과 새 프로젝트 생성, 빌드·실행 명령이 나뉘어 있습니다. 기기 목록 조회와 앱 설치·제거·실행도 하위 명령으로 제공됩니다!

```mermaid
flowchart LR
    A[SwiftPM 패키지] --> B[xtool 빌드]
    B --> C[앱 서명]
    C --> D[기기에 설치]
    D --> E[실행과 확인]
```

## 라이브러리로도 쓸 수 있을까요?

xtool 자체를 Swift 패키지로 가져다 쓰는 방식도 안내됩니다. 자기 앱에서 Apple Developer Services와 iOS 기기 등을 다루는 용도입니다. 다만 명령줄 인터페이스는 시맨틱 버저닝을 지향하지만 Swift 인터페이스는 같은 보장을 하지 않는다고 밝힙니다. 2.0 베타에서는 핫 리로딩과 Xcode 프로젝트 빌드, macOS 앱 컴파일이 들어갔고 피드백을 받는 단계입니다. 설치 경로도 리눅스와 윈도우, macOS로 나뉘어 안내되니 자기 환경에 맞는 문서부터 확인하면 됩니다. 즉 지금은 완성품이라기보다, 맥 없이 iOS 개발 파이프라인을 세울 수 있는지 시험하기 좋은 시점입니다!

```mermaid
flowchart TD
    A[설치 가이드] --> B[튜토리얼 첫 앱]
    B --> C[명령줄 빌드와 설치]
    C --> D[2.0 베타 기능 시험]
    D --> E[피드백 반영]
```

맥이 있어야만 iOS를 만진다는 전제가, 도구 하나로 흔들리기 시작했습니다!

원본 링크 : [https://github.com/xtool-org/xtool](https://github.com/xtool-org/xtool)

