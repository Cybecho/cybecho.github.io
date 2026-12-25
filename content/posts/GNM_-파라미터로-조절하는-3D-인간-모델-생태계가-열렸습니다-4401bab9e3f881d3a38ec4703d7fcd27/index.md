---
title: "GNM: 파라미터로 조절하는 3D 인간 모델 생태계가 열렸습니다"
date: 2026-12-24T00:00:00.000Z
draft: false
tags: ["AI"]
series: ["Let's Open Source"]
description: "GNM Head와 Body 미리보기, 사진에서 3D 머리를 추정하는 도구와 실행 전제를 정리했습니다."
featured_image: "https://cybecho.github.io/covers/post632-diagram.webp"
notion_id: "4401bab9-e3f8-81d3-a38e-c4703d7fcd27"
---

# GNM: 파라미터로 조절하는 3D 인간 모델 생태계가 열렸습니다

> **Summary**
> GNM Head와 Body 미리보기, 사진에서 3D 머리를 추정하는 도구와 실행 전제를 정리했습니다.

---

**3줄 요약**

- GNM은 파라미터로 조절하는 3D 인간 모델과 인식 스택을 모은 오픈소스 생태계입니다.
- 머리 모델과 전신 미리보기, 사진에서 3D 머리를 추정하는 도구가 공개됐습니다.
- Apache 2.0 라이선스이며 Python 3.12 이상과 LLVM 같은 실행 전제가 있습니다!
![Image](<https://cybecho.github.io/covers/post632-diagram.webp>)

GitHub 저장소: [https://github.com/google/GNM](https://github.com/google/GNM)

사람의 몸을 숫자 몇 개로 조절할 수 있다면 아바타와 가상 피팅, 모션 캡처가 어떻게 달라질까요? GNM은 그 질문에 통계 모델로 답하는 프로젝트입니다. 이름은 게놈처럼 읽는다고 소개합니다.

## 무엇이 공개됐을까요?

GNM Shape는 파라미터 기반 3D 통계 모델입니다. GNM Head는 피부와 눈알, 치아와 혀까지 조절할 수 있는 고충실도 머리 모델이고, GNM Body 미리보기는 전신과 머리, 손을 하나로 묶어 골격과 연조직 정체성을 분리하고 표정과 자세를 다룹니다!

GNM Head Prediction은 인식 쪽입니다. 제약 없는 RGB 이미지와 단안 영상을 표정 있는 3D 머리 메시로 바꿉니다. 모델만 주는 게 아니라 사진에서 모델로 가는 길까지 함께 여는 구조입니다. NumPy와 JAX, PyTorch, TensorFlow 백엔드를 지원합니다!

```mermaid
flowchart LR
    A[사진과 영상] --> B[머리 추정과 피팅]
    B --> C[파라미터]
    C --> D[GNM Head 메시]
    C --> E[GNM Body 메시]
    D --> F[아바타와 렌더링]
    E --> F
```

## 시작 조건은 무엇일까요?

Python 3.12 이상이 필요하고 3.12와 3.13에서 테스트됐습니다. 렌더링에는 Mitsuba와 LLVM이 필요해 운영체제마다 설치 방법이 다릅니다. 영상 예제는 `ffmpeg`가 경로에 있어야 합니다!

설치는 저장소를 받아 전체 패키지를 설치하는 방식입니다. 체크포인트를 Kaggle에서 받으려면 별도 패키지가 필요합니다. 라이선스는 Apache 2.0이라 상업적 사용도 가능합니다. 머리 모델의 기술 보고서는 arXiv에 공개돼 있습니다!

## 왜 생태계라고 부를까요?

로드맵은 모델 하나가 아니라 통계 모델 묶음과 인식, 분석 기술을 함께 내놓는 그림입니다. 2026년 12월에는 전신 미리보기와 인식 스택 첫 공개가 이어졌습니다. 모델과 추정 도구가 같은 파라미터 공간을 공유하면 응용이 붙기 쉬워집니다.

주의할 점은 미리보기 단계라는 것입니다. 전신 모델은 아직 완성형이 아니고 실행 전제도 가볍지 않습니다. 그래도 인간 모델을 열린 생태계로 푸는 방향 자체는 분명합니다. 닫힌 아바타 파이프라인에 공개 기준점이 생기는 셈입니다.

원본 링크: [https://github.com/google/GNM](https://github.com/google/GNM)

