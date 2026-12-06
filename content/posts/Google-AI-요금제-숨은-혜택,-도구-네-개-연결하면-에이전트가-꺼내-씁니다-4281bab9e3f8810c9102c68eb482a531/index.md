---
title: "Google AI 요금제 숨은 혜택, 도구 네 개 연결하면 에이전트가 꺼내 씁니다"
date: 2026-11-30T00:00:00.000Z
draft: false
tags: ["AI","agent","인사이트"]
series: ["AI Harness"]
description: "Google AI Pro와 Ultra에는 Colab 컴퓨팅 단위, 클라우드 크레딧, Flow 크레딧, 대용량 저장소가 포함되어 있으며, 관련 도구 네 개를 에이전트에 연결하면 필요할 때 명령어로 활용할 수 있습니다. GPU 종류와 지역별 제공 여부, 크레딧 만료일은 계정에서 확인해야 합니다."
featured_image: "https://cybecho.github.io/covers/post448-diagram.webp"
notion_id: "4281bab9-e3f8-810c-9102-c68eb482a531"
---

# Google AI 요금제 숨은 혜택, 도구 네 개 연결하면 에이전트가 꺼내 씁니다

> **Summary**
> Google AI Pro와 Ultra에는 Colab 컴퓨팅 단위, 클라우드 크레딧, Flow 크레딧, 대용량 저장소가 포함되어 있으며, 관련 도구 네 개를 에이전트에 연결하면 필요할 때 명령어로 활용할 수 있습니다. GPU 종류와 지역별 제공 여부, 크레딧 만료일은 계정에서 확인해야 합니다.

---

- Google AI Pro와 Ultra 요금제에는 Colab 컴퓨팅 단위, 클라우드 크레딧, Flow 크레딧, 대용량 저장소가 함께 들어 있습니다.
- 도구 네 개를 에이전트 대화창에 연결하면 이 혜택들을 명령어로 꺼내 쓸 수 있습니다.
- 다만 GPU 종류와 지역 제공 여부는 계정마다 다르므로, 내 계정 화면에서 먼저 확인해야 합니다.
![Image](<https://cybecho.github.io/covers/post448-diagram.webp>)

구독료는 매달 나가는데 혜택은 절반도 못 쓰고 있는 기분, 익숙하시죠? Google AI 요금제가 그렇습니다. 채팅과 코딩 한도만 보고 가입했는데, 안을 열어 보면 Colab 컴퓨팅 단위, Google Cloud 크레딧, Flow 크레딧, 수십 TB 저장소가 한 묶음으로 들어 있습니다. 문제는 이 혜택들이 각자 다른 화면에 흩어져 있어, 연결하지 않으면 그냥 사라진다는 점입니다!

🎥 [동영상 보기](https://www.youtube.com/watch?v=-fO4nnOyIpM)

## 어떤 혜택이 숨어 있습니까?

첫째, Colab 컴퓨팅 단위입니다. Pro는 매달 200단위, Ultra는 등급에 따라 1,000에서 2,000단위가 들어갑니다. 공식 Colab CLI를 연결하면 에이전트가 명령어 한 줄로 클라우드 GPU를 켜고, 끝나면 끄는 식으로 쓸 수 있습니다. 단위는 90일이면 만료되므로 쌓아 두는 전략은 통하지 않습니다!

둘째, Google Developer Program을 통한 클라우드 크레딧입니다. Pro는 매달 10달러, Ultra는 등급에 따라 40달러에서 100달러까지 받습니다. Compute Engine이나 Vertex AI, Gemini API 같은 곳에 쓸 수 있는 별도 지갑입니다.

셋째, Flow 크레딧입니다. Pro는 매달 1,000점, Ultra는 10,000점에서 25,000점까지 들어갑니다. 오픈소스 도구인 gflow-cli를 연결하면 말 한마디로 Veo 영상과 Nano Banana 그림을 만들 수 있습니다. 그림 생성은 크레딧을 쓰지 않는 경우가 많다는 점도 알아 둘 만합니다.

넷째, 저장소와 Workspace입니다. Pro는 5TB, Ultra는 20TB에서 30TB까지 들어갑니다. 공식 Workspace CLI를 연결하면 드라이브와 Gmail, 문서와 시트를 명령어로 다룰 수 있습니다.

```mermaid
flowchart LR
    A[에이전트 대화창] --> B[Colab CLI]
    A --> C[Developer Program]
    A --> D[gflow-cli]
    A --> E[Workspace CLI]
    B --> F[클라우드 GPU]
    C --> G[클라우드 크레딧]
    D --> H[영상과 그림 생성]
    E --> I[드라이브와 메일과 문서]
```

## 연결하면 뭐가 달라질까요?

핵심은 혜택을 사람이 찾아다니는 구조에서, 에이전트가 필요할 때 꺼내 쓰는 구조로 바뀐다는 점입니다. 무거운 연산이 필요하면 Colab GPU를 켜고, 영상이 필요하면 Flow 크레딧을 쓰고, 결과물은 드라이브에 정리합니다. 구독이 대화창 하나로 수렴하는 셈입니다!

주의할 점도 있습니다. 어떤 GPU가 배정되는지는 Google이 모델명을 못 박지 않았고, 가용성에 따라 달라집니다. 지역마다 제공 여부가 다를 수 있어, 한국 계정에서는 Colab 혜택이 제한될 수 있다는 지적도 있습니다. 크레딧 소진 속도와 만료일도 계정 화면에서 직접 확인하는 것이 안전합니다.

```mermaid
flowchart TD
    A[요금제 혜택 확인] --> B{내 계정에 보이는가}
    B -->|보인다| C[도구 네 개 연결]
    B -->|안 보인다| D[지역과 등급 확인]
    C --> E[에이전트가 필요할 때 사용]
    E --> F[만료 전에 소진]
```

결론은 단순합니다. 이미 내고 있는 구독료 안에 GPU와 크레딧과 저장소가 들어 있다면, 안 쓰는 쪽이 손해입니다. 연결은 한 번이면 되고, 그다음부터는 혜택이 일을 합니다!

