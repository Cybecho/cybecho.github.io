---
title: "Surya: 689M 모델 하나로 OCR·레이아웃·표까지 읽습니다"
date: 2026-12-05T00:00:00.000Z
draft: false
tags: ["AI","local-llm","Python"]
series: ["Self-Hosted AI"]
description: "Surya 2.5는 689M 파라미터 문서 OCR·레이아웃 모델로 91개 언어를 다루고 H100 한 장에서 초당 4.5페이지를 읽습니다. 코드는 Apache 2.0이지만 모델 가중치는 별도 라이선스입니다."
featured_image: "image_ec4adcd3a42b1cb59977a2c9.webp"
notion_id: "42d1bab9-e3f8-81f4-9d28-fcbdfc83d22e"
---

# Surya: 689M 모델 하나로 OCR·레이아웃·표까지 읽습니다

> **Summary**
> Surya 2.5는 689M 파라미터 문서 OCR·레이아웃 모델로 91개 언어를 다루고 H100 한 장에서 초당 4.5페이지를 읽습니다. 코드는 Apache 2.0이지만 모델 가중치는 별도 라이선스입니다.

---

**3줄 요약**

- Surya 2.5는 689M 파라미터 문서 OCR·레이아웃 모델로, 91개 언어를 다룹니다.
- OmniParseBench 85.9점, olmOCR-bench 83.7퍼센트, H100 한 장에서 초당 4.5페이지입니다.
- 코드는 Apache 2.0이지만 모델 가중치는 별도 라이선스라 상업 사용 조건을 봐야 합니다!
![Image](image_ec4adcd3a42b1cb59977a2c9.webp)

GitHub 저장소: [https://github.com/datalab-to/surya](https://github.com/datalab-to/surya)
스캔한 문서를 텍스트로 바꾸는 일은 쉬워 보입니다. 그런데 표가 깨지고, 읽기 순서가 뒤섞이고, 제목과 본문이 섞이면 그때부터 진짜 일이 시작되죠. Surya는 그 구조까지 한 모델로 읽겠다는 접근입니다.

## 한 모델이 무엇을 읽을까요?

페이지 전체를 한 번 읽어 블록마다 종류, 위치, 내용을 돌려줍니다. 표는 병합 셀까지 살린 HTML로, 수식은 LaTeX로, 제목·캡션·머리말·꼬리말은 읽기 순서대로 나옵니다. 한국어 내부 벤치마크 점수는 77.9퍼센트라, 영어 문서만큼은 아니라는 점도 함께 봐야 합니다!

속도도 강점입니다. 192 DPI에서 H100 한 장으로 초당 약 4.5페이지, 이전 버전보다 1.7배 빠릅니다. 출력 토큰이 페이지당 약 1,514개로 줄어든 것이 속도 향상의 큰 이유입니다.

```mermaid
flowchart LR
    A[문서 페이지] --> B[Surya 2.5]
    B --> C[텍스트·제목]
    B --> D[표 HTML]
    B --> E[레이아웃·읽기 순서]
```

## 어떻게 돌릴까요?

`pip install surya-ocr`로 설치하면 첫 실행 때 추론 서버를 자동으로 띄웁니다. NVIDIA GPU는 Docker나 Podman으로, CPU와 Apple Silicon은 llama.cpp로 돌립니다. 무거운 로컬 ML 의존성을 클라이언트에서 뺀 구조라 파이프라인에 넣기 쉽습니다!

```mermaid
flowchart TD
    A[설치] --> B{실행 환경}
    B --> C[GPU: vLLM]
    B --> D[CPU·Mac: llama.cpp]
    C --> E[구조화 결과]
    D --> E
```

상업 사용 전에는 가중치 라이선스를 꼭 확인해야 합니다. 연구·개인·소규모 스타트업은 무료지만, 그 이상은 별도 계약이 필요합니다. 성능과 조건을 같이 보는 것이 이 도구의 사용법입니다!

실무에서는 샘플 문서로 먼저 재는 편이 좋습니다. 표가 많은 보고서, 다단 편집 논문, 오래된 스캔본처럼 성격이 다른 페이지를 섞어 보면 약점이 드러납니다. 오래된 스캔은 벤치마크에서도 가장 어려운 범주로 남았습니다. 평균 점수보다 내 문서에서의 실패 양상을 보는 것이 도입 판단에 더 가깝습니다. 어떤 문서부터 시험해 보시겠어요?

원본 링크: [https://github.com/datalab-to/surya](https://github.com/datalab-to/surya)

