---
title: "K-Shorts Studio: 주제 한 줄이면 쇼츠 한 편, 대본부터 업로드까지 자동으로 됩니다"
date: 2026-11-24T00:00:00.000Z
draft: false
tags: ["video-generation","AI Generate"]
series: ["AI Media"]
description: "K-Shorts Studio automates short-form video creation from a single topic, generating scripts, Korean narration, images, subtitles, and music, with batch production, long-video conversion, and scheduled YouTube publishing. It offers a free, modifiable basic engine, while external AI may incur costs; the Windows-only app requires additional setup for some features."
featured_image: "image_29fdaebf1ee1f2dc8aabad61.webp"
notion_id: "4211bab9-e3f8-8105-afdf-e94478290c18"
---

# K-Shorts Studio: 주제 한 줄이면 쇼츠 한 편, 대본부터 업로드까지 자동으로 됩니다

> **Summary**
> K-Shorts Studio automates short-form video creation from a single topic, generating scripts, Korean narration, images, subtitles, and music, with batch production, long-video conversion, and scheduled YouTube publishing. It offers a free, modifiable basic engine, while external AI may incur costs; the Windows-only app requires additional setup for some features.

---

- 주제 한 줄만 입력하면 대본, 한국어 음성, 장면 이미지, 자막, 배경음악까지 이어져 9:16 쇼츠 한 편이 완성됩니다.
- 긴 영상을 쇼츠로 바꾸고 여러 편을 한 번에 만들며, 유튜브 예약 업로드와 자동 발행까지 됩니다.
- API 키 없이 기본 무료 엔진으로 시작할 수 있지만, 외부 AI를 쓰면 비용이 들고 일부 기능은 별도 설정이 필요합니다.
![Image](image_29fdaebf1ee1f2dc8aabad61.webp)

쇼츠 하나를 만들려면 손이 몇 번이나 갈까요? 주제를 정하고, 대본을 쓰고, 목소리를 녹음하고, 장면에 맞는 이미지를 찾고, 자막을 달고, 음악을 고르고, 렌더링을 돌립니다. 혼자서 하면 한 편에 한나절이 훌쩍 갑니다. 그래서 쇼츠를 매일 올리겠다는 다짐은 일주일을 못 넘기는 경우가 많습니다. 이 프로그램은 그 손길을 한 줄 입력으로 줄이겠다는 시도입니다!

## 주제 한 줄이 쇼츠 한 편이 되려면?

흐름은 한 줄로 이어집니다. 주제를 입력하면 대본이 나오고, 한국어 음성이 입혀지고, 문장마다 장면 이미지가 붙고, 자막과 배경음악이 더해져 9:16 세로 영상으로 렌더링됩니다. 첫 3초에 시선을 잡는 문구가 맨 앞에 오고, 키워드는 자막에서 강조됩니다. 쇼츠는 첫 3초가 승부처입니다!

```mermaid
flowchart LR
    A[주제 한 줄 입력] --> B[대본 생성]
    B --> C[한국어 음성]
    C --> D[장면 이미지]
    D --> E[자막 + 배경음악]
    E --> F[9:16 쇼츠 렌더링]
```

![Image](image_80efdb0a4dab2e753bc0b5bb.jpg)

실제 렌더링 결과는 위와 같은 구성입니다. 상단 제목, 3초 후킹 문구, 문장마다 바뀌는 이미지, 키워드가 강조된 자막이 한 화면에 들어갑니다.

## 한 편 말고 여러 편, 긴 영상도 될까요?

됩니다. 이미 있는 긴 영상을 쇼츠로 바꾸는 기능이 있고, 주제 목록을 넣어 여러 편을 한 번에 만들 수도 있습니다. 만든 영상은 유튜브 예약 업로드와 자동 발행까지 이어집니다. 주제만 모아두면, 올리는 시간까지 정해둘 수 있습니다. 예약까지 걸어두면 올리는 일도 손에서 놉니다!

```mermaid
flowchart LR
    A[주제 목록] --> B[순차 자동 제작]
    B --> C[완성된 쇼츠]
    C --> D[예약 업로드]
    D --> E[자동 발행]
```

| 기능 | 내용 |
| --- | --- |
| AI 쇼츠 자동 제작 | 주제 입력부터 렌더링까지 한 번에 |
| 한국어 음성·자막 | 한국어 음성과 자동 자막 생성 |
| 롱폼 → 쇼츠 변환 | 긴 영상을 쇼츠로 바꾸기 |
| 일괄 제작 | 여러 편을 한 번에 만들기 |
| 예약 업로드·자동 발행 | 유튜브 업로드 시간 예약 |
| 무료 엔진 | API 키 없이 기본 엔진으로 제작 |

## 무료인데, 어디까지 무료일까요?

MIT 라이선스로 공개돼 자유롭게 수정하고 쓸 수 있습니다. 기본 무료 엔진은 API 키 없이도 제작이 됩니다. 다만 외부 AI를 쓰면 그 비용은 따로 들고, 일부 라이선스 서버 기능은 별도 구성이 필요합니다. "무료"가 "0원"과 같은 말이 아니라는 점은 미리 알아두는 게 좋습니다!

한 가지 더 확인할 점이 있습니다. 윈도우 데스크톱 프로그램이라 윈도우 10·11에서 돌아가고, `Electron` + `React` + `TypeScript`로 만들어졌으며 렌더링에는 `FFmpeg`과 `libass`를 씁니다. 맥이나 리눅스에서는 쓸 수 없습니다.

2026년 여름쯤 만들어 두었던 프로그램이 11월에 무료로 공개됐습니다. 주제 한 줄로 시작해서 업로드 예약까지 이어지는 흐름, 쇼츠를 꾸준히 만드는 일의 무게를 덜어주는 도구입니다. 매일 올릴 주제만 있다면, 나머지는 맡겨볼 만합니다!

원본 링크: [https://lnkd.in/p/gJY8kECX](https://lnkd.in/p/gJY8kECX)

