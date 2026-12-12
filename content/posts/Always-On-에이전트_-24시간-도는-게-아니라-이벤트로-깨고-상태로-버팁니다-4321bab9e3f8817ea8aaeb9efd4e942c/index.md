---
title: "Always-On 에이전트: 24시간 도는 게 아니라 이벤트로 깨고 상태로 버팁니다"
date: 2026-12-10T00:00:00.000Z
draft: false
tags: ["AI","agent","harness"]
series: ["AI Harness"]
description: "Always-On 에이전트를 Event Inbox와 Timers, Memory, Permissions, Outbox 다섯 요소로 나눠 정리했습니다. 435편 서베이의 Return-Arc Gap처럼 삭제와 롤백이 장기 운영의 핵심이라는 점을 확인했습니다."
featured_image: "https://cybecho.github.io/covers/post521-diagram.webp"
notion_id: "4321bab9-e3f8-817e-a8aa-eb9efd4e942c"
---

# Always-On 에이전트: 24시간 도는 게 아니라 이벤트로 깨고 상태로 버팁니다

> **Summary**
> Always-On 에이전트를 Event Inbox와 Timers, Memory, Permissions, Outbox 다섯 요소로 나눠 정리했습니다. 435편 서베이의 Return-Arc Gap처럼 삭제와 롤백이 장기 운영의 핵심이라는 점을 확인했습니다.

---

**3줄 요약**

- Always-On 에이전트는 24시간 쉬지 않고 도는 프로세스가 아니라, 이벤트와 타이머로 짧게 깨어나는 비동기 시스템입니다.
- 뼈대는 Event Inbox, Timers, Memory, Permissions, Outbox 다섯 요소입니다.
- 오래 운영할수록 어려운 쪽은 기억 쌓기가 아니라 권한·범위·출처·삭제·롤백을 통제하는 일입니다!
![Image](<https://cybecho.github.io/covers/post521-diagram.webp>)

에이전트에게 일을 맡겨 놓고 자리를 비운 적 있으시죠? 답장이 오면 이어서 처리하고, 매일 아침 브리핑도 알아서 보내면 좋겠다는 생각이 듭니다. 이 글은 그런 에이전트가 내부에서 어떻게 깨고, 무엇을 기억하고, 어디서 막혀야 하는지를 정리했습니다!

## Always-On은 정말 항상 켜져 있을까요?

이름과 달리 핵심은 세 가지입니다. 사용자 요청이 없어도 외부 이벤트나 타이머로 실행될 수 있고, 실행 뒤 필요한 상태가 유지되며, 그 상태를 근거로 후속 작업을 이어갑니다. 평소에는 잠들어 있다가 웹훅이나 일정이 도착할 때만 짧게 깨어나는 구조입니다. 그래서 모든 입력은 Event Inbox에 먼저 쌓입니다. 핸들러는 즉시 응답하고, 워커가 중간에 죽어도 미완료 이벤트를 다시 잡아 재시도합니다. Timers는 3시간 뒤 확인 같은 1회성 후속 조치와 매일 아침 브리핑 같은 정기 스케줄을 맡습니다. Memory는 떨어진 실행을 하나로 잇고, Permissions는 승인 필요한 도구 호출을 멈춰 세우며, Outbox는 결과 전달과 중복 발송 방지를 담당합니다!

```mermaid
flowchart LR
    A[이벤트와 타이머] --> B[Event Inbox]
    B --> C[짧은 실행]
    C --> D[Memory와 Permissions]
    D --> E[Outbox 전달]
```

## 기억을 쌓으면 왜 오히려 나빠질까요?

서베이 논문 435편을 분류하면 검색 269편, 쓰기 200편에 연구가 몰린 반면 롤백은 27편뿐이었습니다. 저장과 검색은 앞쪽 구간이고, 갱신·삭제·감사·롤백은 뒤쪽 구간인데 이 비대칭을 Return-Arc Gap이라고 부릅니다. 검증 없이 텍스트 메모리를 계속 요약해 쌓으면 초반에는 좋아지다가, 어느 시점부터 메모리를 쓰지 않는 기준보다 성능이 떨어지는 현상도 소개됐습니다. 잘못된 판단이 규칙으로 굳고, 바뀐 환경에서도 옛 절차를 반복하기 때문입니다. 그래서 상태 항목에는 값만이 아니라 누가 허가했는지, 어디까지 유효한지, 어디서 왔는지, 어떻게 되돌릴지가 함께 붙어야 합니다!

```mermaid
flowchart TD
    A[기억 저장과 검색] --> B[갱신과 삭제]
    B --> C[감사 기록 확인]
    C --> D[롤백과 권한 회수]
    D --> E[장기 운영 안정화]
```

Always-On의 본질은 오래 켜 두는 기술이 아니라, 쌓인 상태를 통제하며 오래 운영하는 기술입니다!

원본 링크 : [https://zzsza.github.io/ai/2026/11/27/always-on-agents-architecture/](https://zzsza.github.io/ai/2026/11/27/always-on-agents-architecture/)

