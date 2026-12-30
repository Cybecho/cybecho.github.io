---
title: "Hy4.1 Flash: 플래그십의 19분의 1 비용으로 문서와 PC를 다룹니다"
date: 2026-12-29T00:00:00.000Z
draft: false
tags: ["AI","local-llm","인사이트"]
series: ["On-Device AI"]
description: "Hy4.1 Flash ist ein multimodales MoE-Modell mit 220 Milliarden Parametern, von denen pro Token etwa 12 Milliarden aktiv sind. In einer unternehmenseigenen Bewertung erzielte es nahezu die Leistung des Flaggschiffs zu rund einem Neunzehntel der Kosten und erreichte bei Computeraufgaben eine Erfolgsquote von 74,9 Prozent. Die offenen Gewichte, Unterstützung für gängige Bereitstellungswerkzeuge und ein Kontextfenster von bis zu einer Million Tokens machen es für Dokumenten- und PC-Aufgaben interessant; komplexe App-übergreifende Abläufe und die eingeschränkte Aussagekraft der Eigenbewertungen bleiben zu beachten."
featured_image: "https://cybecho.github.io/covers/post646-diagram.webp"
notion_id: "4451bab9-e3f8-8182-b5e9-d7d0b426bc2b"
---

# Hy4.1 Flash: 플래그십의 19분의 1 비용으로 문서와 PC를 다룹니다

> **Summary**
> Hy4.1 Flash ist ein multimodales MoE-Modell mit 220 Milliarden Parametern, von denen pro Token etwa 12 Milliarden aktiv sind. In einer unternehmenseigenen Bewertung erzielte es nahezu die Leistung des Flaggschiffs zu rund einem Neunzehntel der Kosten und erreichte bei Computeraufgaben eine Erfolgsquote von 74,9 Prozent. Die offenen Gewichte, Unterstützung für gängige Bereitstellungswerkzeuge und ein Kontextfenster von bis zu einer Million Tokens machen es für Dokumenten- und PC-Aufgaben interessant; komplexe App-übergreifende Abläufe und die eingeschränkte Aussagekraft der Eigenbewertungen bleiben zu beachten.

---

**3줄 요약**

- 텐센트 Hy4.1 Flash는 전체 2,200억 개 매개변수 중 토큰당 약 120억 개만 켜는 멀티모달 MoE 모델입니다.
- 자체 업무 평가에서 플래그십의 약 19분의 1 비용으로 비슷한 점수를 기록했습니다!
- 컴퓨터 조작 벤치마크 성공률 74.9%, 최대 100만 토큰 컨텍스트, 가중치 공개까지 갖췄습니다.
![Image](<https://cybecho.github.io/covers/post646-diagram.webp>)

모델 성능표에서 점수는 높은데 작업당 비용을 보면 손이 멈추는 순간, 있으시죠? 에이전트 업무는 한 번의 호출로 끝나지 않으니까요. Hy4.1 Flash는 그 비용 쪽을 정면으로 겨냥한 모델입니다!

## 비용부터 살펴봅니다

텐센트 자체 업무 수행 평가에서 이 모델은 작업당 약 0.05달러에 58.5점, 플래그십은 약 0.95달러에 60.1점을 기록했습니다. 점수 차이는 작고 비용 차이는 약 19배입니다. 프레젠테이션과 문서 편집, 스프레드시트 작업이 좋아졌고 SVG와 2D 애니메이션, 시각 디자인에서는 플래그십을 앞섰다고 합니다. 자체 평가라는 단서는 붙지만, 방향은 분명합니다!

```mermaid
flowchart LR
    A["텍스트·이미지 입력"] --> B["하이브리드 어텐션"]
    B --> C["전문가 512개 중 16개 활성화"]
    C --> D["문서·프레젠테이션·시트 작업"]
    C --> E["컴퓨터 조작 74.9%"]
    D --> F["작업당 약 0.05달러"]
    E --> F
```

## 구조는 어떻게 가벼워졌을까요?

최근 512개 토큰을 보는 슬라이딩 윈도우 어텐션과 중요한 토큰 최대 2,048개를 고르는 희소 어텐션을 섞었습니다. 전문가 모델은 작은 차원 공간에서 연산하고, 토큰마다 전문가 512개 중 16개와 공용 전문가 1개만 켜집니다. 자주 나오는 토큰 조합은 해시로 조회하는 Engram 구조도 들어갔습니다. 작은 보조 모델이 다음 토큰 후보를 먼저 만들고 본 모델이 검증하는 추측 디코딩까지 내장했습니다!

## 직접 돌릴 수 있을까요?

일반 버전과 INT4 양자화 버전, GGUF 버전의 가중치가 공개됐고 Transformers, vLLM, SGLang 배포를 지원합니다. OpenAI 호환 API를 제공해 기존 클라이언트로 호출할 수 있고, 추론을 끄는 모드도 고를 수 있습니다. 라이선스는 Apache 2.0 기반에 상업적 이용 조건이 붙은 형태라, 대규모 MaaS 사업자는 별도 서면 라이선스가 필요할 수 있습니다.

## 무엇을 조심해야 할까요?

사전학습 단계 성능은 플래그십보다 낮았고, 여러 앱을 연계하는 복잡한 업무는 아직 개선이 필요하다고 합니다. 숫자가 전부 자체 평가 중심이라는 점도 감안해야 합니다. 그래도 문서 작업과 PC 조작처럼 반복이 많은 업무에서 비용을 19분의 1로 낮추는 방향은 실무 감각과 맞닿아 있습니다!

결국 Hy4.1 Flash의 메시지는 단순합니다. 가장 똑똑한 모델이 아니라, 업무를 끝까지 돌릴 수 있는 가격의 모델이 에이전트 시대를 연다는 것입니다.

원본 링크: [https://news.hada.io/topic?id=39729](https://news.hada.io/topic?id=39729)

