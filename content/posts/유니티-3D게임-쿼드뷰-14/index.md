---
title: "유니티 3D게임 쿼드뷰 14"
date: 2023-02-25T00:00:00.000Z
draft: false
tags: ["C#","UNITY"]
series: ["Unity Game Clones"]
description: "UI 구성 및 EventSystem 사용법, RectTransform의 스크린 좌표 이해, 글자 크기 문제 해결 방법, 선명한 글자 얻는 방법, HP 구현 방법에 대한 설명이 포함되어 있습니다. 게임 UI는 여러 판넬을 만들고 필요할 때 불러오는 방식으로 작업합니다."
featured_image: "image_f9e5a2d85f1913654d460092.webp"
notion_id: "1326f328-573e-4360-8b0e-060a3f305b1a"
---

# 유니티 3D게임 쿼드뷰 14

> **Summary**
> UI 구성 및 EventSystem 사용법, RectTransform의 스크린 좌표 이해, 글자 크기 문제 해결 방법, 선명한 글자 얻는 방법, HP 구현 방법에 대한 설명이 포함되어 있습니다. 게임 UI는 여러 판넬을 만들고 필요할 때 불러오는 방식으로 작업합니다.

---

🎥 [동영상 보기](https://www.youtube.com/watch?v=N4PLRkupABM&list=PLO-mt5Iu5TeYkrBzWKuTCl6IUm_bA6BKy&index=14)

> 🔥 **게임 UI는 판넬을 용도에 맞춰 여러개 만들고 판넬 속에 필요한 UI를 구현한 후에 필요할때마다 판넬 전체를 불러오는방식으로 작업합니다

EX)인게임 플란넬, 게임오버 플란넬, 게임스타트 플란넬**

![Image](image_f9e5a2d85f1913654d460092.webp)

> 🔥 **우클릭 - UI - canvas 클릭하면 등장하는 EventSystem은 입력키를받는 컴포넌트라 생각하면 된다**
> ![Image](image_1f82855ec9f64f891cc1d751.webp)
>
>

> 🔥 **RectTransform → 스크린좌표임 월드좌표와 다릅니다**
> ![Image](image_962f4bf657a3226317d648d2.webp)
>
>

> 🔥 **Set Native Size 이미지를 원래 크기로 맞추는 기능**
> ![Image](image_3a9b62f1bb3b39c94486ada9.webp)
>
>

> 🔥 **UI Text 글자크기가 박스보다 클경우 사라지는 현상을 해결하는방법은 다음과같다**
> ![Image](image_dd6143b02414af30dbaeec0a.webp)
>
>

> 🔥 **선명한 글자를 얻는 방법은 다음과같다
스케일을 줄인다 → 줄인 비율만큼 폰트사이즈를 늘린다**
> ![Image](image_ab9fabc85fbc15e4a19199d5.webp)
>
>

> 🔥 **UI 중심과 위치의 방향 기준**
> ![Image](image_9c18d987200e00f663efdeb9.webp)
>
>

> 🔥 **HP구현방법**
> ![Image](image_22b02fa4a68abdae198266d9.webp)
>
> ### 패널안에 Empty Group만들고 배경Image 자식으로 설정 후에 이미타입 simple로 변경하고 Set Native Size 누른 후에 다시 Slice 해둔다음에 배경 Image 속에 자식으로 피통이 될 내부 Image를 생성해 배경 Image와 동일한작업을하고 앵커피벗은 우측으로 고정 (피깎이는걸 구현하기 위해) 
>
>

