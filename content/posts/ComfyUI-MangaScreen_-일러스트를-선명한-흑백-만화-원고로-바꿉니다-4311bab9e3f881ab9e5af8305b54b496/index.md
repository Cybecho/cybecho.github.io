---
title: "ComfyUI-MangaScreen: 일러스트를 선명한 흑백 만화 원고로 바꿉니다"
date: 2026-12-10T00:00:00.000Z
draft: false
tags: ["AI","image-generation","생성형 이미지"]
series: ["AI Media"]
description: "ComfyUI-MangaScreen은 선과 명암을 분리해 일러스트를 선명한 흑백 만화 원고로 변환하는 커스텀 노드입니다. Qwen-Image 편집을 활용하는 전체 워크플로우와 편집 모델 없이 CPU에서도 쓸 수 있는 가벼운 워크플로우를 제공합니다."
featured_image: "https://cybecho.github.io/covers/post516-diagram.webp"
notion_id: "4311bab9-e3f8-81ab-9e5a-f8305b54b496"
---

# ComfyUI-MangaScreen: 일러스트를 선명한 흑백 만화 원고로 바꿉니다

> **Summary**
> ComfyUI-MangaScreen은 선과 명암을 분리해 일러스트를 선명한 흑백 만화 원고로 변환하는 커스텀 노드입니다. Qwen-Image 편집을 활용하는 전체 워크플로우와 편집 모델 없이 CPU에서도 쓸 수 있는 가벼운 워크플로우를 제공합니다.

---

**3줄 요약**

- 일러스트를 깔끔한 흑백 만화 페이지로 바꾸는 ComfyUI 커스텀 노드가 공개됐습니다.
- 일반 하프톤과 달리 선을 따로 분리해 뭉개지지 않게 처리한다고 합니다.
- Qwen-Image 편집과 함께 쓰는 전체 버전, 편집 모델 없는 가벼운 버전이 있습니다!
![Image](<https://cybecho.github.io/covers/post516-diagram.webp>)

GitHub 저장소: [https://github.com/ashukae/ComfyUI-MangaScreen](https://github.com/ashukae/ComfyUI-MangaScreen)

흑백 필터를 씌웠더니 선까지 도트로 뭉개져 만화 같지 않았던 적이 있으신가요? 이 노드는 만화가가 레이어를 나누듯 선과 명암, 톤을 따로 처리합니다. 어떻게 만화 원고가 되는지 정리했습니다!

## 일반 하프톤과 무엇이 다를까요?

일반 하프톤 필터는 그림 전체의 회색을 도트로 바꾸기 때문에 선이 탁해지고 피부와 하이라이트까지 점이 깔린다고 합니다. Manga Finish는 먼저 선을 분리합니다. 길고 가는 것은 선으로, 뭉친 덩어리는 점이나 노이즈로 보고 선만 선명한 검정으로 따로 둡니다. 선을 마스크한 채 명암을 읽어 선 주위에 어두운 번짐이 남지 않게 하고, 명암은 종이흰색과 밝은 톤, 어두운 톤, 솔리드 블랙 네 단계로 밀어 넣는다고 합니다. 부드러운 그림자는 그라데이션 톤으로, 인쇄는 페이지 정렬 45도 도트 스크린 하나로 처리해 모아레가 생기지 않는다고 합니다. 검은 영역 안에서는 주요 주름과 솔기를 가는 흰 선으로 남긴다고 합니다!

```mermaid
flowchart LR
    A[일러스트 입력] --> B[선 분리]
    B --> C[명암 읽기]
    C --> D[네 단계 면 정리]
    D --> E[45도 도트 스크린 인쇄]
```

## 어떤 노드와 워크플로우가 있을까요?

노드는 세 개입니다. `Manga Finish`는 `screen_lines` 기본값 200과 `white_point` 0.80, `black_point` 0.30을 갖고, `Manga Levels`는 흑백 변환과 레벨 조정으로 편집 모델을 쓸 수 없을 때의 가벼운 전처리라고 합니다. `Manga Panel`은 4:3과 16:9, 3:4, 1:1 크롭과 테두리, 여백, 종이와 잉크 질감을 더해 한 컷으로 잘라낸다고 합니다. 워크플로우는 두 가지입니다. QWEN-Manga는 Qwen-Image 2.1 Turbo 편집으로 먼저 다시 그린 뒤 Manga Finish로 마무리하고, Manga-Lite는 편집 모델 없이 Manga Levels부터 Manga Panel까지 CPU에서도 돌아간다고 합니다. 작업 크기는 2MP이고, 설치는 `ComfyUI/custom_nodes`에 받은 뒤 ComfyUI를 재시작하면 되며, `opencv-python`과 `numpy`가 필요하다고 합니다!

필터가 아니라 만화가의 작업 순서를 흉내 낸다는 점이, 이 노드를 그냥 흑백 변환과 다르게 만드는 지점입니다!

```mermaid
flowchart TB
    A[입력 이미지] --> B{QWEN-Manga}
    B --> C[Qwen-Image 편집 후 Manga Finish]
    A --> D{Manga-Lite}
    D --> E[Manga Levels부터 Panel까지]
```

원본 링크 : [https://github.com/ashukae/ComfyUI-MangaScreen](https://github.com/ashukae/ComfyUI-MangaScreen)

