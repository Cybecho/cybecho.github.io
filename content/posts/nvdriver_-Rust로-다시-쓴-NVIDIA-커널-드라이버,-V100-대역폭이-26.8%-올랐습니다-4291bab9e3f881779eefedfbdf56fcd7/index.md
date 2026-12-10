---
title: "nvdriver: Rust로 다시 쓴 NVIDIA 커널 드라이버, V100 대역폭이 26.8% 올랐습니다"
date: 2026-12-01T00:00:00.000Z
draft: false
tags: ["AI","리버스엔지니어링","Infra"]
series: ["Let's Linux!"]
description: "NVIDIA 독점 커널 드라이버를 대체하려는 클린룸 Rust 드라이버 nvdriver를 정리했습니다. 제한 해제 목록, V100 실물 검증 수치와 다른 GPU의 검증 경계까지 담았습니다."
featured_image: "image_4a02e61472336e95d3fad0e6.webp"
notion_id: "4291bab9-e3f8-8177-9eef-edfbdf56fcd7"
---

# nvdriver: Rust로 다시 쓴 NVIDIA 커널 드라이버, V100 대역폭이 26.8% 올랐습니다

> **Summary**
> NVIDIA 독점 커널 드라이버를 대체하려는 클린룸 Rust 드라이버 nvdriver를 정리했습니다. 제한 해제 목록, V100 실물 검증 수치와 다른 GPU의 검증 경계까지 담았습니다.

---

- nvdriver는 NVIDIA 독점 커널 드라이버를 대체하려는 클린룸 방식의 오픈소스 Rust 드라이버입니다.
- 기존 CUDA 라이브러리와 PyTorch를 수정 없이 쓰는 것을 목표로 하고, 제품 등급별 소프트웨어 제한 해제를 내세웁니다.
- Tesla V100 실물 검증에서는 메모리 대역폭이 26.8% 올랐지만, 다른 GPU는 아직 오프라인 검증 단계입니다.
![Image](image_4a02e61472336e95d3fad0e6.webp)

GitHub 저장소: [https://github.com/nvdriver/nvdriver](https://github.com/nvdriver/nvdriver)
GPU 드라이버가 하드웨어가 아니라 등급표로 기능을 막는다면 어떨까요? 소비자용 카드끼리 데이터를 직접 주고받는 P2P 전송, NVENC 동시 인코딩 세션 수 같은 제한이 대표적입니다. nvdriver는 그 제한을 커널 드라이버 수준에서 풀겠다는 프로젝트입니다. `#![no_std]` Rust 코어에 최소한의 C 연결 계층을 붙인 구조로, x86_64와 ARM64의 외장 PCIe GPU를 대상으로 합니다!

## 무엇을 그대로 두고 무엇을 바꿉니까?

![Image](image_1c823d8216a863df5ae70ce1.webp)

바꾸는 건 커널 드라이버뿐입니다. `libcuda.so`, `nvidia-smi`, PyTorch, cuDNN, NCCL, `llama.cpp` 같은 사용자 공간 소프트웨어는 수정 없이 쓰는 것이 목표입니다. 기존 모듈과는 정확한 버전 브리지로 연결합니다. Maxwell부터 Volta까지는 Rust로 직접 지원하고, Turing 이후는 GSP-RM 경로를 탑니다.

푸는 제한 목록이 길습니다. PCIe P2P와 Resizable BAR1을 기본으로 켜고, NVENC 세션과 텔레메트리 제한을 해제하고, 채굴용 CMP 카드의 연산 기능을 활성화합니다. 비관리자 하드웨어 프로파일링도 기본 허용입니다. 하드웨어가 할 수 있는 일을 소프트웨어가 막지 않겠다는 선언에 가깝습니다!

```mermaid
flowchart LR
    A[기존 CUDA와 PyTorch] --> B[사용자 공간 라이브러리]
    B --> C[nvdriver 커널 모듈]
    C --> D[GPU 하드웨어]
    C --> E[P2P와 NVENC 제한 해제]
    C --> F[센서와 클럭 노출]
```

## 숫자는 어디까지 믿을 수 있습니까?

실물 검증은 Tesla V100-SXM2-32GB 8장에서 이뤄졌습니다. HBM2 클럭을 기본 877.5MHz에서 V100S 출하 사양인 1107MHz로 올리자, STREAM Triad 대역폭이 821.85에서 1,041.72GB/s로 26.8% 올랐습니다. `llama.cpp` 프롬프트 평가도 12.3% 빨라졌고, CUDA 호환성 검사 77개를 통과했습니다!

다만 경계도 분명합니다. 성능 향상의 대부분은 클럭 해제에서 옵니다. 드라이버 자체가 마법처럼 빠른 것이 아닙니다. Maxwell과 Pascal, Turing 이후 GPU는 오프라인 검증 단계이고, 디스플레이를 연결한 GPU도 실물 검증 전입니다. 일부 카드에서는 높은 클럭에서 멈춤이 보고됐습니다. 커널 드라이버인 만큼, 운영 시스템에 바로 올릴 물건은 아직 아닙니다.

```mermaid
flowchart TD
    A[V100 8장 실물 검증] --> B[대역폭 26.8% 증가]
    A --> C[호환성 검사 77개 통과]
    D[다른 아키텍처] --> E[오프라인 검증 단계]
    F[디스플레이 연결 GPU] --> E
    B --> G[클럭 해제가 주된 원인]
```

그럼에도 이 프로젝트가 던지는 질문은 큽니다. 내가 산 하드웨어의 성능을 누가 정합니까? nvdriver는 그 답을 드라이버 코드로 되묻고 있습니다!

원본 링크: [https://share.google/asnEG5tqU3jouwq8M](https://share.google/asnEG5tqU3jouwq8M)

