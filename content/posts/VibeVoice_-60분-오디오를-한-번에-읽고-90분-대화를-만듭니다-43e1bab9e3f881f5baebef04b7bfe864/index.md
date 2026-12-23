---
title: "VibeVoice: 60분 오디오를 한 번에 읽고 90분 대화를 만듭니다"
date: 2026-12-22T00:00:00.000Z
draft: false
tags: ["AI","local-llm"]
series: ["Self-Hosted AI"]
description: "VibeVoice là bộ mô hình AI giọng nói mã nguồn mở của Microsoft, có thể phiên âm liên tục tới 60 phút với thông tin người nói, thời gian và nội dung, đồng thời tổng hợp hội thoại dài tới 90 phút với tối đa bốn người nói. Mô hình hỗ trợ nhiều ngôn ngữ và có biến thể chạy thời gian thực, nhưng phần tổng hợp cần được kiểm chứng thêm trước khi dùng thương mại hoặc thực tế."
featured_image: "https://cybecho.github.io/covers/post619-diagram.webp"
notion_id: "43e1bab9-e3f8-81f5-baeb-ef04b7bfe864"
---

# VibeVoice: 60분 오디오를 한 번에 읽고 90분 대화를 만듭니다

> **Summary**
> VibeVoice là bộ mô hình AI giọng nói mã nguồn mở của Microsoft, có thể phiên âm liên tục tới 60 phút với thông tin người nói, thời gian và nội dung, đồng thời tổng hợp hội thoại dài tới 90 phút với tối đa bốn người nói. Mô hình hỗ trợ nhiều ngôn ngữ và có biến thể chạy thời gian thực, nhưng phần tổng hợp cần được kiểm chứng thêm trước khi dùng thương mại hoặc thực tế.

---

**3줄 요약**

- VibeVoice는 마이크로소프트가 공개한 오픈소스 음성 AI 모델 모음으로, 음성 인식과 합성을 함께 다룹니다.
- 인식 모델은 60분 오디오를 한 번에 처리해 누가 언제 무엇을 말했는지 구조화해 내놓습니다.
- 합성 쪽은 최대 90분, 화자 4명까지의 긴 대화를 한 번에 만들 수 있게 설계됐습니다!
![Image](<https://cybecho.github.io/covers/post619-diagram.webp>)

GitHub 저장소: [https://github.com/microsoft/VibeVoice](https://github.com/microsoft/VibeVoice)

회의 녹음 한 시간을 전사하면 화자가 뒤섞이고 맥락이 끊기는 경험, 있으시죠? 기존 인식 모델은 오디오를 짧은 조각으로 잘라 처리해서 긴 흐름을 잃기 쉽습니다. 이 모음은 그 조각내기를 없애는 쪽으로 설계됐습니다!

## 60분을 한 번에 읽으면 무엇이 달라질까요?

인식 모델은 최대 60분 연속 오디오를 64K 토큰 안에서 한 번에 받습니다. 출력은 텍스트만이 아니라 화자, 타임스탬프, 내용을 묶은 구조화 전사입니다. 이름이나 전문 용어 같은 맞춤 핫워드를 주면 그 단어를 중심으로 정확도를 끌어올릴 수 있습니다!

50개 넘는 언어를 기본 지원하고, 파인튜닝 코드와 vLLM 추론, 음성이 들어오는 동안 청크 단위로 전사하는 스트리밍 변형까지 공개됐습니다. CPU에서 도는 경량 추론 엔진도 따로 나와 모델이 4.62GB에서 1.58GB로 줄고 GPU 없이 실시간 전사가 됩니다.

```mermaid
flowchart LR
    A[긴 오디오 입력] --> B[7.5Hz 연속 음성 토크나이저]
    B --> C[언어 모델 맥락 이해]
    C --> D[화자와 시간과 내용 전사]
    C --> E[확산 헤드 음향 생성]
    E --> F[긴 음성 합성]
```

## 합성 쪽은 어디까지 가나요?

합성 모델은 최대 90분, 화자 4명의 대화를 한 번에 합성하며 화자 일관성을 유지합니다. 실시간 변형은 0.5B 크기로 첫 소리까지 약 300ms 지연에, 10분 안팎의 긴 생성을 스트리밍으로 이어 갑니다. 한국어 포함 아홉 개 언어의 실험 화자도 추가됐습니다!

핵심 기술은 초당 7.5프레임이라는 아주 낮은 프레임레이트의 연속 음성 토크나이저입니다. 음질을 지키면서 시퀀스 길이를 줄여 긴 오디오 처리가 싸집니다. 언어 모델이 대화 흐름을 이해하고 확산 헤드가 음향 디테일을 만드는 구조입니다.

다만 주의할 점도 분명합니다. 합성 코드는 의도와 다른 사용 사례가 발견돼 저장소에서 제거된 이력이 있고, 프로젝트는 상업이나 실사용 전에 추가 검증이 필요하다고 밝힙니다. 연구와 개발 목적이라는 선을 스스로 그은 셈입니다!

라이선스는 MIT입니다. 긴 오디오를 조각내지 않는다는 한 가지 결정이 인식과 합성 양쪽의 설계를 바꾼 사례로 읽힙니다.

원본 링크: [https://github.com/microsoft/VibeVoice](https://github.com/microsoft/VibeVoice)

