---
title: "Inkling 2 Mini: 거절을 지운 16GB 로컬 모델, 노트북에서 오프라인으로 돕니다"
date: 2026-11-23T00:00:00.000Z
draft: false
tags: ["local-llm","보안","인사이트"]
series: ["Self-Hosted AI"]
description: "Inkling 2 Mini to otwarty, multimodalny model, który można uruchomić lokalnie i offline, choć zalecane zasoby są większe, niż sugeruje deklaracja o 16 GB pamięci. Społecznościowa wersja bez odmów usuwa zabezpieczenia, dlatego wymaga ostrożnego użycia i dodatkowych barier ochronnych, zwłaszcza przed udostępnieniem innym."
featured_image: "https://cybecho.github.io/covers/post399-diagram.webp"
notion_id: "4211bab9-e3f8-81e3-9572-ec88fb50bd25"
---

# Inkling 2 Mini: 거절을 지운 16GB 로컬 모델, 노트북에서 오프라인으로 돕니다

> **Summary**
> Inkling 2 Mini to otwarty, multimodalny model, który można uruchomić lokalnie i offline, choć zalecane zasoby są większe, niż sugeruje deklaracja o 16 GB pamięci. Społecznościowa wersja bez odmów usuwa zabezpieczenia, dlatego wymaga ostrożnego użycia i dodatkowych barier ochronnych, zwłaszcza przed udostępnieniem innym.

---

- Thinking Machines Lab의 오픈 웨이트 모델 Inkling 2 Mini가 나왔습니다. 26.4B MoE에 활성 파라미터 3.4B, 텍스트와 이미지를 받고 최대 100만 토큰까지 봅니다.
- 커뮤니티의 무검열 빌드는 거절 방향을 지워 유해 프롬프트 81개에 대한 거절을 0번으로 만들었고, 사이버보안 벤치마크에서는 Opus 5.5를 앞섰다고 소개됐습니다.
- 16GB 메모리면 노트북에서 오프라인으로 돌릴 수 있고 비용은 0원입니다. 다만 거절이 없는 모델이라 쓰는 사람이 직접 기준을 정해야 합니다.
![Image](<https://cybecho.github.io/covers/post399-diagram.webp>)

로컬 AI를 돌려보고 싶은데, 클라우드 요금도, 내 글이 서버로 나가는 것도 꺼려진 적 있으시죠? 모델을 내 컴퓨터에 두면 그 두 가지 걱정은 사라집니다. 문제는 성능과 용량이었습니다. 이번 모델은 그 경계에 정확히 걸쳐 있습니다!

## Inkling 2 Mini, 특별한 점

전 OpenAI CTO가 세운 연구실에서 2026년 11월 20일에 공개한 오픈 웨이트 멀티모달 모델입니다. 아파치 2.0 라이선스로 나왔고, 24층 루프 트랜스포머에 전문가 혼합 구조를 얹었습니다. 전체 파라미터 26.4B 가운데 토큰마다 실제로 쓰는 건 3.4B뿐입니다. 텍스트와 이미지를 입력으로 받고, 컨텍스트는 최대 100만 토큰까지 열립니다.

체크포인트는 약 20GB입니다. 공식 안내는 32GB 이상 메모리의 애플 실리콘이나 DGX Spark, VRAM 32GB 이상 GPU를 권합니다. 작다고 얕보는 건 금물입니다. 에이전트·도구 사용·코딩 보조·대화까지 일반 목적 용도로 설계됐습니다.

## 무검열 빌드는 어떻게 거절을 지우나요?

원본 모델은 민감한 요청 대부분을 거절합니다. 커뮤니티의 무검열 빌드는 거절을 만드는 방향 자체를 가중치에서 지워버립니다. 거절 행동이 하나의 방향으로 인코딩된다는 연구에 바탕을 둔 방식입니다. 방향을 직교 제거하면 모델은 그 방향을 표현할 수 없게 되고, 거절도 사라집니다.

소개된 수치는 이렇습니다. 유해 프롬프트 81개에 원본은 81개 전부 거절했지만, 무검열 빌드는 0번 거절했습니다. 사이버보안 벤치마크에서는 74.58%로 Opus 5.5의 55.36%를 앞섰다고 소개됐습니다. 숫자는 소개 글의 주장이라 그대로 믿기보다, 방향 자체가 바뀌었다는 점에 주목하는 게 맞습니다.

![Image](<https://cybecho.github.io/covers/post399-inkling.jpg>)

## 내 컴퓨터에서 어떻게 돌릴까요?

양자화 빌드를 받아 `llama.cpp`나 `Ollama` 같은 런타임으로 실행합니다. 권장 파일은 4비트 양자화로 약 18GB, 메모리가 부족하면 3비트 약 13GB, 2비트 약 11GB까지 내려갑니다. 이미지 입력을 쓰려면 비전 프로젝터 파일도 함께 받습니다. 컨텍스트는 메모리가 넉넉하면 32K, 아니면 8K로 잡습니다.

설치는 코딩 에이전트에 붙여넣는 프롬프트 한 장으로 끝난다는 소개도 있습니다. 컴퓨터 사양을 확인하고, 무검열 빌드와 공식 빌드 중 고르고, 들어갈 만한 가장 큰 파일을 설치하는 흐름입니다. 16GB 메모리면 된다고 안내돼 있습니다. 오프라인, 0원, 내 컴퓨터 밖으로 나가는 게 없습니다!

```mermaid
flowchart TD
    A[모델 파일 받기] --> B[런타임 준비]
    B --> C[메모리·용량 확인]
    C --> D[가장 큰 맞는 파일 선택]
    D --> E[오프라인 대화 시작]
```

## 원래 모델과 무검열 빌드, 뭐가 다를까요?

```mermaid
flowchart LR
    subgraph 원본["원본 모델"]
        O1[민감한 요청 거절] --> O2[안전 장치 내장]
    end
    subgraph 무검열["무검열 빌드"]
        U1[거절 방향 제거] --> U2[거절 0번]
    end
```

같은 모델인데 거절만 빠져 있습니다. 성능은 거의 그대로 유지된다고 소개됩니다. 그래서 "가장 위험한 로컬 AI"라는 표현이 붙었습니다. 위험하다는 건 모델이 강해서가 아니라, 거절이라는 장치가 없어졌기 때문입니다.

## 위험하다는 말, 받아들이는 법

거절이 사라진 모델은 쓰는 사람의 기준이 곧 안전 장치입니다. 연구, 레드팀, 창작처럼 통제된 환경에서 쓸 때 의미가 있습니다. 최종 사용자에게 그대로 내보내면 안 됩니다. 내보내기 전에 직접 보호 장치를 얹어야 합니다.

로컬에서 오프라인으로, 0원에, 거절 없이 돕니다. 그 자유가 곧 책임이라는 점만 잊지 않으면 됩니다! 모델을 고르는 일과 모델을 다스리는 일은 다른 일입니다!

