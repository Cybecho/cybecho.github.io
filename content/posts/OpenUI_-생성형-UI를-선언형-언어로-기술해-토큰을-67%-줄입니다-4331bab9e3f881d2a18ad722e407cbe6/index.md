---
title: "OpenUI: 생성형 UI를 선언형 언어로 기술해 토큰을 67% 줄입니다"
date: 2026-12-12T00:00:00.000Z
draft: false
tags: ["AI","coding","skill"]
series: ["AI Harness"]
description: "생성형 UI를 위한 오픈 표준 OpenUI를 정리했습니다. 선언형 언어 OpenUI Lang의 토큰 절감 주장과 프레임워크별 렌더링 구조를 README 기준으로 확인했습니다."
featured_image: "https://cybecho.github.io/covers/post536-diagram.webp"
notion_id: "4331bab9-e3f8-81d2-a18a-d722e407cbe6"
---

# OpenUI: 생성형 UI를 선언형 언어로 기술해 토큰을 67% 줄입니다

> **Summary**
> 생성형 UI를 위한 오픈 표준 OpenUI를 정리했습니다. 선언형 언어 OpenUI Lang의 토큰 절감 주장과 프레임워크별 렌더링 구조를 README 기준으로 확인했습니다.

---

**3줄 요약**

- OpenUI는 생성형 UI를 위한 오픈 표준을 표방합니다.
- 선언형 언어 OpenUI Lang은 JSON보다 토큰을 최대 67% 적게 쓴다고 합니다.
- React부터 SwiftUI까지 프레임워크별 렌더링을 지원합니다!
![Image](<https://cybecho.github.io/covers/post536-diagram.webp>)

GitHub 저장소: [https://github.com/thesysdev/openui](https://github.com/thesysdev/openui)

LLM에게 화면을 만들라고 하면 HTML이 길게 쏟아져 토큰이 줄줄 새는 장면, 본 적 있으시죠? 이 프로젝트는 생성형 UI를 위한 오픈 표준을 표방합니다. 모델이 HTML이나 JSX를 직접 생성하는 대신, 간결한 선언형 언어로 UI를 기술하게 하는 방식입니다!

## 구조는 어떻게 될까요?

중심에는 OpenUI Lang이라는 간결하고 스트리밍 우선인 언어가 있습니다. 컴포넌트를 정의하면 그 라이브러리에서 프롬프트 지시를 생성하고, 모델이 스트리밍하는 출력을 그대로 렌더링합니다. 프레임워크에 종속되지 않는 코어가 React와 Vue, Svelte, Angular, SwiftUI, Jetpack Compose 런타임을 뒷받침합니다. 차트와 폼, 표, 레이아웃 같은 내장 컴포넌트 라이브러리도 함께 제공됩니다!

```mermaid
flowchart LR
    A[컴포넌트 정의] --> B[프롬프트 지시 생성]
    B --> C[모델이 선언형 UI 출력]
    C --> D[스트리밍 렌더링]
    D --> E[프레임워크별 화면]
```

## 숫자는 무엇을 말할까요?

OpenUI Lang은 JSON보다 토큰을 최대 67% 적게 쓴다고 주장합니다. 토큰이 줄면 비용과 지연이 함께 줄고, 스트리밍 렌더링으로 화면이 더 빨리 나타납니다. 사이트에서는 별 약 1만 4,777개와 대시보드, 여행 계획 같은 데모를 함께 보여 줍니다. 공식 암호화폐나 토큰은 없다는 경고도 README에 명시됐습니다. 이름이 같은 사칭 프로젝트를 조심하라는 뜻입니다!

```mermaid
flowchart TD
    A[긴 HTML 생성] --> B[선언형 언어 전환]
    B --> C[토큰 사용 감소]
    C --> D[비용과 지연 감소]
    D --> E[빠른 화면 표시]
```

생성형 UI의 병목은 모델 성능만이 아닙니다. 모델이 뱉는 표현의 길이가 곧 비용입니다. 표현을 줄이는 표준이 그 병목을 직접 건드립니다.

도입 검토에서는 자기 컴포넌트 라이브러리를 정의했을 때 프롬프트 지시가 얼마나 길어지는지부터 재면 됩니다. 토큰 절감 주장은 컴포넌트 구성에 따라 달라지기 때문입니다. 스트리밍 렌더링이 기존 화면 구조와 맞는지도 함께 확인해야 합니다. 컴포넌트 라이브러리가 이미 갖춰진 조직일수록 전환 비용이 낮습니다. 정의된 컴포넌트를 선언형 언어로 연결하는 작업이 중심이 되기 때문입니다. 반대로 라이브러리가 없으면 그 구축부터가 과제입니다.

생성형 UI의 승부는 화려한 화면이 아니라, 짧은 표현으로 같은 화면을 만드는 데 있습니다!

원본 링크: [https://share.google/omXWtJCvvfV4JrdFv](https://share.google/omXWtJCvvfV4JrdFv)

