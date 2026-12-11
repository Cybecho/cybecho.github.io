---
title: "qm: 팀이 함께 쓰는 에이전트를 자기 클라우드에서 직접 운영합니다"
date: 2026-12-09T00:00:00.000Z
draft: false
tags: ["AI","agent","harness"]
series: ["AI Harness"]
description: "qm은 Slack과 웹에서 팀이 함께 사용하는 셀프호스트 에이전트 하네스로, 사람·채널·공유 채팅별로 메모리와 파일, 권한, 샌드박스를 격리합니다. 코어와 Postgres를 자체 인프라에서 운영하고, Docker나 클라우드 템플릿으로 배포할 수 있으며, 기본 보안 설정은 Auto입니다. 다만 격리는 정식 멀티테넌트 보안 경계가 아닙니다."
featured_image: "https://cybecho.github.io/covers/post511-diagram.webp"
notion_id: "4311bab9-e3f8-81a0-adcd-f88469968d5c"
---

# qm: 팀이 함께 쓰는 에이전트를 자기 클라우드에서 직접 운영합니다

> **Summary**
> qm은 Slack과 웹에서 팀이 함께 사용하는 셀프호스트 에이전트 하네스로, 사람·채널·공유 채팅별로 메모리와 파일, 권한, 샌드박스를 격리합니다. 코어와 Postgres를 자체 인프라에서 운영하고, Docker나 클라우드 템플릿으로 배포할 수 있으며, 기본 보안 설정은 Auto입니다. 다만 격리는 정식 멀티테넌트 보안 경계가 아닙니다.

---

**3줄 요약**

- Slack과 웹에서 팀이 함께 쓰는 멀티플레이어 에이전트 하네스가 공개됐습니다.
- 사람과 채널, 공유 채팅마다 메모리와 파일, 권한이 격리된 스코프가 주어집니다.
- 코어와 Postgres, 샌드박스를 자기 인프라에서 돌리는 셀프호스트 방식입니다!
![Image](<https://cybecho.github.io/covers/post511-diagram.webp>)

GitHub 저장소: [https://github.com/yc-software/qm](https://github.com/yc-software/qm)

팀 채널에서 에이전트를 함께 쓰다 보면, 누구의 대화인지, 누구의 파일인지가 뒤섞이지 않을까 걱정되시지 않나요? 이 하네스는 스코프별 격리와 자기 클라우드 운영으로 그 문제를 풉니다. 어떤 구조인지, 어떻게 시작하는지 정리했습니다!

## 스코프 격리는 어떻게 돌아갈까요?

팀원은 Slack이나 웹 앱에서 메시지를 보내 코드 실행과 도구 조회, 내부 웹 앱 게시, 크론과 웹훅 자동화를 맡긴다고 합니다. 각 사람과 채널, 공유 채팅, 봇마다 메모리와 파일, 권한, 크론, 온디맨드 샌드박스가 격리된 스코프가 주어집니다. Postgres가 대화 기록과 상태를 자기 클라우드에 저장하고, 매 턴은 선택한 모델 제공자를 호출합니다. 에이전트 루프는 멀티프로바이더 Pi를 쓰고, 코어에서는 `execute` 같은 작은 도구 집합을 제공한다고 합니다. 벤더 호스트 에이전트와 달리 코어와 Postgres, 샌드박스를 자기 인프라에서 자기 모델 키로 운영한다는 점이 핵심입니다!

```mermaid
flowchart LR
    A[Slack과 웹 메시지] --> B[헤드리스 코어]
    B --> C[Postgres 대화 기록 저장]
    B --> D[스코프별 격리 샌드박스]
    D --> E[코드 실행과 도구 호출]
```

## 시작하려면 무엇이 필요할까요?

로컬 Docker 기준 요구사항은 Node.js 24.22.1 이상과 Docker, 모델 제공자 API 키입니다. `qm init`으로 스캐폴드를 만들고 `qm check`로 검증한 뒤, `qm setup`으로 비밀값을 설정하고 `qm up`으로 Postgres와 코어, 웹 UI를 띄운다고 합니다. 웹 UI는 `localhost:8082`에서 열린다고 합니다. 클라우드 배포는 AWS와 Render, [Fly.io](http://fly.io/) 템플릿이 있고, DigitalOcean과 E2B 템플릿도 있으며, 호스팅 옵션으로 Agent 37이 있다고 합니다. 라이선스는 MIT입니다. 보안 자세는 Strict와 Auto, Dangerous 세 단계로 나뉘고, 기본값은 Auto라고 합니다. 다만 README는 격리와 승인, 검사가 깊이 있는 방어일 뿐 정식 멀티테넌트 경계는 아니라고 밝힙니다!

팀 에이전트를 남의 클라우드가 아니라 내 인프라에서 운영하고 싶다면, 스코프 격리부터 살펴볼 만한 하네스입니다!

```mermaid
sequenceDiagram
    participant 팀원
    participant 코어
    participant 샌드박스
    팀원->>코어: Slack 메시지 전송
    코어->>샌드박스: 격리된 스코프에서 실행
    샌드박스-->>팀원: 결과와 상태 반환
```

원본 링크 : [https://github.com/yc-software/qm](https://github.com/yc-software/qm)

