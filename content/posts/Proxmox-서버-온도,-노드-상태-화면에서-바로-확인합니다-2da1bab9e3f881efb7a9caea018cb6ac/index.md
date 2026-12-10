---
title: "Proxmox 서버 온도, 노드 상태 화면에서 바로 확인합니다"
date: 2025-12-31T00:00:00.000Z
draft: false
tags: ["ProxMox","Infra","Util"]
series: ["Let's Homelab!"]
description: "Proxmox 웹 UI 노드 상태에 CPU와 저장장치 온도, 팬 속도, RAM 온도, UPS와 메인보드 정보를 표시하는 센서 모드입니다. lm-sensors, drivetemp, dmidecode를 쓰고 Nodes.pm과 pvemanagerlib.js를 패치하므로 백업과 복구 경로가 중요합니다."
featured_image: "image_88e0c45a91fe1a658cf37855.webp"
notion_id: "2da1bab9-e3f8-81ef-b7a9-caea018cb6ac"
---

# Proxmox 서버 온도, 노드 상태 화면에서 바로 확인합니다

> **Summary**
> Proxmox 웹 UI 노드 상태에 CPU와 저장장치 온도, 팬 속도, RAM 온도, UPS와 메인보드 정보를 표시하는 센서 모드입니다. lm-sensors, drivetemp, dmidecode를 쓰고 Nodes.pm과 pvemanagerlib.js를 패치하므로 백업과 복구 경로가 중요합니다.

---

- Proxmox 웹 UI 노드 상태 화면에 CPU와 저장장치 온도, 팬 속도까지 표시하는 센서 모드입니다.
- `lm-sensors`와 `drivetemp`, `dmidecode`를 이용해 RAM 온도와 UPS, 메인보드 정보도 함께 보여 줍니다.
- 시스템 파일을 패치하는 방식이라 백업과 복구 경로를 먼저 확보하는 일이 설치만큼 중요합니다.
![Image](image_88e0c45a91fe1a658cf37855.webp)

GitHub 저장소: [https://github.com/Meliox/PVE-mods](https://github.com/Meliox/PVE-mods)
홈서버 팬 소리가 갑자기 커지면 웹 UI부터 열게 됩니다. 그런데 CPU 사용률은 보여도 정작 온도는 보이지 않죠. 터미널로 들어가 센서 값을 따로 확인해야 한다면, 상태 화면이 반쪽처럼 느껴지지 않을까요?

## 노드 화면에서 어떤 값이 보일까요?

이 모드는 CPU, NVMe, HDD, SSD 온도를 섭씨나 화씨로 표시하고 팬 속도와 RAM 온도도 보여 줍니다. 기본 수집은 `lm-sensors`가 맡고, HDD 온도를 읽으려면 `drivetemp` 커널 모듈이 필요합니다. UPS 정보와 `dmidecode` 기반 메인보드·시스템 정보까지 붙일 수 있어, 노드 상태 화면 하나로 하드웨어 분위기를 파악하기 쉬워집니다!

```mermaid
flowchart LR
    A["CPU와 저장장치 센서"] --> D["센서 수집"]
    B["팬과 RAM 센서"] --> D
    C["UPS와 메인보드 정보"] --> D
    D --> E["노드 상태 API"]
    E --> F["Proxmox 웹 UI"]
```

## 설치 순서는 왜 중요할까요?

먼저 `/usr/share/pve-manager/js/pvemanagerlib.js`와 `/usr/share/perl5/PVE/API2/Nodes.pm` 원본을 백업합니다. 다음으로 `Nodes.pm`을 패치해 센서 읽기를 활성화하고, `pvemanagerlib.js`를 수정해 노드 상태 화면을 넓히고 값을 표시합니다. 마지막으로 `pveproxy` 서비스를 재시작하면 변경이 반영됩니다. 옵션은 `install`, `uninstall`, `save-sensors-data` 세 가지라 설치와 제거, 센서 데이터 저장을 나눠 실행할 수 있습니다!

```mermaid
flowchart LR
    A["원본 파일 백업"] --> B["Nodes.pm 패치"]
    B --> C["pvemanagerlib.js 수정"]
    C --> D["pveproxy 재시작"]
    D --> E["웹 UI에서 온도 확인"]
    E --> F["필요하면 uninstall로 복구"]
```

## 업그레이드 뒤에는 다시 확인해야 합니다

편해지는 만큼 조심할 점도 분명합니다. Proxmox를 업그레이드하면 수정한 시스템 파일이 새 파일로 덮어써져 모드가 사라질 수 있습니다. 그때는 무작정 재설치하기보다 백업이 남아 있는지, 현재 버전과 호환되는지부터 확인해야 합니다. 웹 UI를 건드리는 패치인 만큼 복구 경로가 없으면 작은 표시 기능이 큰 점검 거리로 바뀝니다!

결론적으로 이 모드는 온도 확인을 터미널 작업에서 노드 상태 확인으로 끌어올립니다. 백업과 복구 순서를 지키면 홈서버 상태를 훨씬 빠르게 읽을 수 있습니다!

원본 링크: [https://github.com/Meliox/PVE-mods?tab=readme-ov-file%23install](https://github.com/Meliox/PVE-mods?tab=readme-ov-file%23install)

