---
title: "Gemini 4 Neon: 프롬프트 하나로 내 기기에 맞는 로컬 AI를 골라 설치했습니다"
date: 2026-11-30T00:00:00.000Z
draft: false
tags: ["AI","local-llm","prompt-engineering"]
series: ["Self-Hosted AI"]
description: "Gemini 4 Neon usa un prompt per verificarne le specifiche, selezionare e installare un modello AI locale adatto al dispositivo, con approvazione dell’utente a ogni passaggio. Verifica il funzionamento offline e la velocità, conserva le conversazioni sul disco e propone aggiornamenti settimanali senza installarli automaticamente, privilegiando privacy e controllo dell’utente."
featured_image: "https://cybecho.github.io/covers/post441-diagram.webp"
notion_id: "4271bab9-e3f8-8148-ac13-da6bb19662bd"
---

# Gemini 4 Neon: 프롬프트 하나로 내 기기에 맞는 로컬 AI를 골라 설치했습니다

> **Summary**
> Gemini 4 Neon usa un prompt per verificarne le specifiche, selezionare e installare un modello AI locale adatto al dispositivo, con approvazione dell’utente a ogni passaggio. Verifica il funzionamento offline e la velocità, conserva le conversazioni sul disco e propone aggiornamenti settimanali senza installarli automaticamente, privilegiando privacy e controllo dell’utente.

---

- Gemini 4 Neon은 프롬프트 하나로 내 기기에 맞는 로컬 AI를 골라 설치까지 안내하는 패키지입니다.
- 사양 확인부터 모델 비교, 승인, 속도 조정, 주간 업그레이드 제안까지 단계마다 사용자가 결정합니다.
- 설치가 끝나면 인터넷을 끊어도 동작하고, 대화 기록은 서버가 아니라 내 디스크에 남습니다.
![Image](<https://cybecho.github.io/covers/post441-diagram.webp>)

로컬 AI를 써 보고 싶은데, 내 노트북에 어떤 모델이 돌아갈지부터 막막하지 않으셨습니까? 모델 이름은 수백 개이고, 양자화니 VRAM이니 하는 말부터 벽처럼 느껴졌습니다. Gemini 4 Neon은 그 벽을 프롬프트 하나로 넘자는 시도입니다! 코딩 에이전트 Antigravity에 프롬프트를 넣으면, 에이전트가 기기 사양을 확인하고 감당할 수 있는 가장 강한 모델을 골라 설치까지 진행했습니다.

🎥 [동영상 보기](https://www.youtube.com/watch?v=xhG-jNObuz4)

## 사양 확인부터 어떻게 시작합니까?

첫 단계는 읽기 전용 명령으로 OS, RAM, GPU, VRAM, 디스크 여유 공간을 확인하는 일이었습니다. 아무것도 바꾸지 않고 재기만 합니다. 그다음 메모리 예산을 계산했습니다. GPU가 있으면 VRAM이 예산이고, Apple Silicon이면 전체 메모리의 3분의 2, GPU가 없으면 RAM의 절반이 예산입니다. 모델 파일 크기에 2GB를 더한 값이 예산 안에 들어야 하고, 디스크는 10GB 여유가 있어야 후보가 됩니다.

후보 풀은 거부 응답을 제거한 오픈 모델 192개였습니다. 여기서 말하는 검열 없음은 마법 같은 약속이 아니라, 특정 체크포인트에서 거부 응답을 줄이거나 제거했다는 뜻입니다. UGI 리더보드에서 점수가 높은 순서로 후보를 추리고, `.gguf` 빌드가 있는 모델만 남겼습니다. 양자화는 Q6_K, Q5_K_M, Q4_K_M, Q3_K_M 순서로 품질을 우선했고, 1순위가 실패할 때를 대비해 백업 후보 2개를 함께 정했습니다!

```mermaid
flowchart TD
    A[읽기 전용 명령으로 사양 확인] --> B[메모리 예산 계산]
    B --> C[오픈 모델 192개 비교]
    C --> D[리더보드 점수순 후보 선정]
    D --> E[양자화와 백업 2개 결정]
    E --> F[사용자 승인 후 설치]
```

## 설치와 속도 조정은 누가 결정합니까?

결정은 끝까지 사용자 몫이었습니다. 설치 단계마다 승인을 받고, Ollama를 설치한 뒤 모델을 내려받았습니다. 컨텍스트 길이는 기본 8192로 잡고, 메모리가 24GB 이상이면 16384까지 늘렸습니다. 속도를 재서 초당 5토큰보다 느리면 양자화 단계를 한 칸 낮춰 가벼운 빌드로 교체했습니다. 속도감이 품질 숫자보다 먼저라는 판단입니다!

![Image](<https://cybecho.github.io/covers/post441-prompt.webp>)

검증 방식도 분명했습니다. Wi-Fi를 끄고 오프라인에서 답이 나오는지 확인했습니다. 인터넷이 끊겨도 동작하고, 서버로 기록이 가지 않으며, 파일이 내 디스크에 남는다는 주장을 그 자리에서 시험하는 셈입니다. GPU가 허용하면 이미지와 영상 생성도 붙였습니다. VRAM 8GB 이상이거나 Apple Silicon 메모리가 16GB 이상이면 ComfyUI를 추가하는 식입니다. 폰에서는 RAM의 40% 미만인 양자화를 고르고, PocketPal AI로 네 번의 탭 안에 설치한 뒤 비행기 모드에서 검증했습니다.

## 설치한 뒤에는 어떻게 굴러갑니까?

매주 일요일 오전 10시에 리더보드를 다시 확인해, 더 강한 모델이 나왔으면 업그레이드를 제안했습니다. 자동으로 설치하지는 않습니다. 제안만 하고 결정은 사용자가 합니다. 이 선을 지킨 점이 마음에 들었습니다!

안전 규칙도 프롬프트 안에 박혀 있었습니다. 공식 출처에서만 받고, 접속은 로컬호스트로만 열고, 백신과 방화벽은 끄지 않으며, 20GB가 넘는 다운로드는 받기 전에 확인을 받습니다. 에이전트에게 설치를 맡길 때 가장 불안한 지점을 규칙으로 막은 것입니다.

```mermaid
flowchart LR
    A[설치 완료] --> B[오프라인 검증]
    B --> C[속도 측정]
    C -->|초당 5토큰 미만| D[가벼운 빌드로 교체]
    C -->|충분히 빠름| E[그대로 사용]
    E --> F[일요일 10시 리더보드 확인]
    F --> G[업그레이드 제안만 하고 승인 대기]
```

균형도 필요합니다. 로컬 실행은 프라이버시에서 분명히 유리했습니다. 대화가 밖으로 나가지 않으니까요. 다만 거부 응답을 제거한 모델은 품질이 들쭉날쭉할 수 있고, 출력의 법과 정책 책임은 결국 사용자에게 남습니다. 프롬프트 하나가 설치의 수고를 덜어 주는 것은 맞습니다! 그래도 무엇을 돌리고 어떻게 쓸지는 여전히 사람이 정해야 합니다.

