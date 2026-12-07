---
title: "오픈소스 OCR 모델 고르기, 1등 점수보다 입력 문서가 먼저입니다"
date: 2026-12-02T00:00:00.000Z
draft: false
tags: ["AI","local-llm","인사이트"]
series: ["Self-Hosted AI"]
description: "오픈소스 OCR 모델 여덟 개를 점수, 출력 형식, 필기, 라이선스로 비교했습니다. LightOnOCR-3와 Chandra OCR 2의 점수 차이 해석부터 문서 종류별 선택 기준까지 담았습니다."
featured_image: "https://cybecho.github.io/covers/post456-diagram.webp"
notion_id: "4291bab9-e3f8-8130-aa75-f36887bd59f8"
---

# 오픈소스 OCR 모델 고르기, 1등 점수보다 입력 문서가 먼저입니다

> **Summary**
> 오픈소스 OCR 모델 여덟 개를 점수, 출력 형식, 필기, 라이선스로 비교했습니다. LightOnOCR-3와 Chandra OCR 2의 점수 차이 해석부터 문서 종류별 선택 기준까지 담았습니다.

---

- 오픈소스 OCR 모델의 정답은 1등 점수가 아니라, 어떤 문서를 넣느냐에 따라 달라집니다.
- 공개 점수 선두는 LightOnOCR-3-4B 86.3점과 Chandra OCR 2 85.8점이지만, 1~2점 차이는 노이즈 수준입니다.
- 필기·양식·위치 정보·라이선스 중 무엇이 중요한지 정하고, 내 문서로 직접 비교하는 것이 순서입니다.
![Image](<https://cybecho.github.io/covers/post456-diagram.webp>)

PDF를 Markdown으로 바꾸려고 OCR 모델을 찾다가, 이름만 열 개가 넘어서 멈춘 적 있으시죠? 요즘 강한 오픈 OCR은 GPU 한 장에서 도는 1B에서 5B 규모의 비전-언어 모델입니다. 문제는 순위가 아니라 용도입니다. 같은 모델도 영어 PDF, 손글씨 양식, 스탬프 찍힌 아카이브에서는 전혀 다르게 동작합니다!

🎥 [동영상 보기](https://www.youtube.com/watch?v=KZIVydFpZNM)

## 점수표는 어떻게 읽어야 할까요?

기준이 되는 olmOCR-Bench는 PDF 1,403개에 단위 테스트 7,010개를 걸어 수식, 오래된 스캔, 표, 다단 레이아웃을 검사합니다. LightOnOCR-3-4B가 86.3점, Chandra OCR 2가 85.8점으로 앞섭니다. 그런데 olmOCR 2가 스스로 밝힌 오차가 ±1.1점입니다. 1~2점 차이로 승자를 정하면 안 되는 이유입니다!

하네스도 다릅니다. 어떤 모델은 페이지를 회전하고 재시도하는 툴킷 점수이고, 어떤 모델은 단일 패스 출력 점수입니다. 필기체 카테고리나 체크박스 양식은 벤치마크가 아예 다루지 않습니다. 내 문서가 그쪽이라면 점수표는 출발점일 뿐입니다.

![Image](<https://cybecho.github.io/covers/post456-output.webp>)

## 출력 형식이 코드를 결정합니다

Markdown만 받으면 인덱싱은 쉽습니다. 대신 표의 위치나 서명 자리는 사라집니다. 라벨과 박스가 붙은 위치 블록을 받으면 크롭과 민감 정보 삭제, 레이아웃 재구성이 가능해집니다. Soma-1X Lite는 스탬프와 서명을 포함한 15개 라벨을 0에서 1000 그리드 위에 찍어 줍니다. dots.mocr은 요소마다 박스와 카테고리를 담은 JSON을 한 번에 반환합니다!

```mermaid
flowchart TD
    A[내 문서 종류 확인] --> B{무엇이 중요한가}
    B -->|점수와 라이선스| C[LightOnOCR-3]
    B -->|필기와 양식| D[Chandra OCR 2]
    B -->|위치와 아카이브| E[Soma-1X Lite]
    B -->|영어 PDF 대량| F[olmOCR 2]
    C --> G[내 문서로 직접 비교]
    D --> G
    E --> G
    F --> G
```

## 그래서 무엇을 고를까요?

작은 GPU에서 최고 점수와 Apache 2.0 라이선스를 원하면 LightOnOCR-3입니다. 0.8B 모델도 85.5점을 기록했습니다. 필기와 양식이 본업이면 Chandra OCR 2가 강하지만, 가중치 라이선스에 매출 조건이 붙어 있어 회사 규모를 먼저 확인해야 합니다. 영어 PDF를 대규모로 돌리고 학습 데이터까지 공개된 모델을 원하면 olmOCR 2가 안전한 기본값입니다. 긴 문서의 토큰 비용이 중요하면 DeepSeek-OCR 계열, 엣지에서 작은 요청을 많이 받으면 GLM-OCR이나 PaddleOCR-VL이 맞습니다!

```mermaid
flowchart LR
    A[후보 두 개 선정] --> B[같은 문서 투입]
    B --> C[누락과 표 구조 비교]
    C --> D[속도와 비용 측정]
    D --> E[모델 확정]
```

결론은 이렇습니다. OCR 모델 선택은 리더보드 1등을 외우는 일이 아니라, 내 문서의 실패 방식을 먼저 정하는 일입니다. 후보를 두 개로 좁히고 같은 페이지로 겨뤄 보십시오. 그 한 번의 비교가 점수표 열 줄보다 정확합니다!

