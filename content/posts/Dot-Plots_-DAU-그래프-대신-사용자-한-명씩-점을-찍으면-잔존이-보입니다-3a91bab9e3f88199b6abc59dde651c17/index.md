---
title: "Dot Plots: DAU 그래프 대신 사용자 한 명씩 점을 찍으면 잔존이 보입니다"
date: 2026-07-26T00:00:00.000Z
draft: false
tags: ["인사이트","이론"]
series: ["Business"]
description: "Dot Plots visualizes each user’s core actions by day, revealing onboarding failures and retention patterns that aggregate metrics like DAU and MAU can hide. It is simple to build from event logs and can scale through sampling, helping teams spot issues such as inactive users or underused seats."
featured_image: "image_4248b237e848c7a48a94067f.webp"
notion_id: "3a91bab9-e3f8-8199-b6ab-c59dde651c17"
---

# Dot Plots: DAU 그래프 대신 사용자 한 명씩 점을 찍으면 잔존이 보입니다

> **Summary**
> Dot Plots visualizes each user’s core actions by day, revealing onboarding failures and retention patterns that aggregate metrics like DAU and MAU can hide. It is simple to build from event logs and can scale through sampling, helping teams spot issues such as inactive users or underused seats.

---

- Dot Plots는 행에 사용자, 열에 날짜를 놓고 핵심 이벤트마다 점을 찍는 행동 분석 그림입니다.
- DAU와 MAU 같은 집계 지표가 숨기는 온보딩 실패와 잔존 패턴이 한눈에 드러납니다.
- 로그를 격자로 파싱하는 것뿐이라 AI 코딩 도구로 10분이면 그릴 수 있습니다.
![Image](image_4248b237e848c7a48a94067f.webp)

DAU 그래프가 우상향하면 안심이 되죠? 그런데 그 안에 한 번 쓰고 안 돌아온 사용자가 몇 명인지, 그래프는 말해 주지 않습니다. Y Combinator가 공개한 Dot Plots는 집계 대신 사용자 한 명씩 점을 찍어 보는 방법입니다!

🎥 [동영상 보기](https://www.youtube.com/watch?v=e5-6rEwzxLs)

## 어떻게 읽을까요?

행 하나가 사용자 한 명, 열 하나가 하루입니다. 점은 앱 열기나 로그인이 아니라 가치를 대표하는 핵심 이벤트에 찍습니다. 음악 앱이면 곡 듣기, 사진 앱이면 사진 공유, B2B면 송장 처리 같은 것들입니다. 첫 사용일 점에는 테두리를 그려 온보딩 시점을 표시합니다. 주 단위로 열을 잡으면 너무 넓어 패턴이 뭉개지니, 일 단위가 기본입니다.

그림을 보면 주중에만 쓰는 사람, 주말에만 쓰는 사람, 첫날 점 하나 찍고 사라진 사람이 바로 갈립니다. 마지막 부류가 많으면 온보딩이나 잔존 문제입니다! 검색은 S, 공개 플레이리스트 가입은 P처럼 기호를 얹고, iOS와 Android를 색으로 나누면 행동 차이까지 읽힙니다.

```mermaid
flowchart LR
    A[사용자 로그 수집] --> B[핵심 이벤트 정의]
    B --> C[행은 사용자 열은 날짜]
    C --> D[이벤트마다 점 찍기]
    D --> E[패턴 읽기]
```

## 수십억 사용자한테도 통할까요?

Google Photos 시절 10억 명이 넘는 사용자 규모에서도 이 그림을 썼다고 합니다. 전체를 그리는 게 아니라 프랑스 iOS 사용자, 미국 고소득 웹 사용자처럼 표본을 잘라 종이에 수십 장 인쇄해 팀이 들여다봤다는 겁니다. 수백 명 규모에서는 유일한 대시보드로 쓸 수 있고, 규모가 커지면 표본 추출로 확장합니다!

B2B 사례도 있습니다. 연 8만 달러 계약을 맺은 고객사에서 10석 중 3석만 활성화된 것을 이 그림으로 확인했고, 결국 해지로 이어졌다는 이야기입니다. 집계 지표였다면 계약 규모 뒤에 숨었을 신호입니다! 만드는 법도 단순합니다. 로그를 2차원 격자로 파싱하는 것뿐이라, 현대 AI 코딩 도구면 10분이면 그릴 수 있다고 합니다.

```mermaid
flowchart TD
    A[사용자 규모] --> B[수백 명 전체를 그림]
    A --> C[수천 명 이상 표본 추출]
    B --> D[잔존과 온보딩 패턴 확인]
    C --> D
```

Dot Plots의 핵심은 새 지표가 아니라 시선의 이동입니다. 평균 뒤에 숨은 사용자 한 명 한 명을 다시 보는 것, 그게 잔존 문제를 찾는 가장 빠른 길입니다!

원본 링크: [https://www.instagram.com/p/DbNvJIDkv8a/](https://www.instagram.com/p/DbNvJIDkv8a/)

원본 링크: [https://www.instagram.com/p/DbNvJIDkv8a/](https://www.instagram.com/p/DbNvJIDkv8a/)

