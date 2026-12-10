---
title: "안드로이드에서 Linux GUI환경을 사용해보자"
date: 2026-01-06T01:12:00.000Z
draft: false
tags: ["RHEL/Fedora/Rocky","Arch","ubuntu"]
series: ["Let's Linux!"]
description: "Termux, proot-distro, Termux:X11, Debian, XFCE, PulseAudio, and fcitx5 enable a rooted-free Linux desktop with Korean input on Android. The guide covers app installation, system and environment setup, desktop launch and shutdown scripts, display optimization, troubleshooting, and optional software."
featured_image: "image_9d0e39c2d131d3aa845394a4.webp"
notion_id: "2e01bab9-e3f8-800f-a707-efb81b953afb"
---

# 안드로이드에서 Linux GUI환경을 사용해보자

> **Summary**
> Termux, proot-distro, Termux:X11, Debian, XFCE, PulseAudio, and fcitx5 enable a rooted-free Linux desktop with Korean input on Android. The guide covers app installation, system and environment setup, desktop launch and shutdown scripts, display optimization, troubleshooting, and optional software.

---

![Image](image_9d0e39c2d131d3aa845394a4.webp)

GitHub 저장소: [https://github.com/termux/termux-app](https://github.com/termux/termux-app)

# Android에서 Linux GUI 환경 구축 완전 가이드

Termux + proot-distro + Termux:X11을 이용한 Debian XFCE 데스크톱 환경 구축 가이드다. 루팅 없이 작동하며, 한글 입력까지 완벽 지원한다.

---

## 목차

1. [개요 및 구조](https://www.notion.so/cybecho/Linux-2e01bab9e3f8800fa707efb81b953afb?v=2361bab9e3f8808dbbce000ce422ed7d#1-%EA%B0%9C%EC%9A%94-%EB%B0%8F-%EA%B5%AC%EC%A1%B0)
1. [사전 준비: 앱 설치](https://www.notion.so/cybecho/Linux-2e01bab9e3f8800fa707efb81b953afb?v=2361bab9e3f8808dbbce000ce422ed7d#2-%EC%82%AC%EC%A0%84-%EC%A4%80%EB%B9%84-%EC%95%B1-%EC%84%A4%EC%B9%98)
1. [Android 시스템 설정](https://www.notion.so/cybecho/Linux-2e01bab9e3f8800fa707efb81b953afb?v=2361bab9e3f8808dbbce000ce422ed7d#3-android-%EC%8B%9C%EC%8A%A4%ED%85%9C-%EC%84%A4%EC%A0%95)
1. [Termux 기본 환경 구성](https://www.notion.so/cybecho/Linux-2e01bab9e3f8800fa707efb81b953afb?v=2361bab9e3f8808dbbce000ce422ed7d#4-termux-%EA%B8%B0%EB%B3%B8-%ED%99%98%EA%B2%BD-%EA%B5%AC%EC%84%B1)
1. [Debian 설치 및 사용자 생성](https://www.notion.so/cybecho/Linux-2e01bab9e3f8800fa707efb81b953afb?v=2361bab9e3f8808dbbce000ce422ed7d#5-debian-%EC%84%A4%EC%B9%98-%EB%B0%8F-%EC%82%AC%EC%9A%A9%EC%9E%90-%EC%83%9D%EC%84%B1)
1. [XFCE 데스크톱 및 한글 환경 설치](https://www.notion.so/cybecho/Linux-2e01bab9e3f8800fa707efb81b953afb?v=2361bab9e3f8808dbbce000ce422ed7d#6-xfce-%EB%8D%B0%EC%8A%A4%ED%81%AC%ED%86%B1-%EB%B0%8F-%ED%95%9C%EA%B8%80-%ED%99%98%EA%B2%BD-%EC%84%A4%EC%B9%98)
1. [환경변수 설정](https://www.notion.so/cybecho/Linux-2e01bab9e3f8800fa707efb81b953afb?v=2361bab9e3f8808dbbce000ce422ed7d#7-%ED%99%98%EA%B2%BD%EB%B3%80%EC%88%98-%EC%84%A4%EC%A0%95)
1. [실행 및 종료 스크립트 작성](https://www.notion.so/cybecho/Linux-2e01bab9e3f8800fa707efb81b953afb?v=2361bab9e3f8808dbbce000ce422ed7d#8-%EC%8B%A4%ED%96%89-%EB%B0%8F-%EC%A2%85%EB%A3%8C-%EC%8A%A4%ED%81%AC%EB%A6%BD%ED%8A%B8-%EC%9E%91%EC%84%B1)
1. [실행 및 한글 입력 설정](https://www.notion.so/cybecho/Linux-2e01bab9e3f8800fa707efb81b953afb?v=2361bab9e3f8808dbbce000ce422ed7d#9-%EC%8B%A4%ED%96%89-%EB%B0%8F-%ED%95%9C%EA%B8%80-%EC%9E%85%EB%A0%A5-%EC%84%A4%EC%A0%95)
1. [화면 최적화](https://www.notion.so/cybecho/Linux-2e01bab9e3f8800fa707efb81b953afb?v=2361bab9e3f8808dbbce000ce422ed7d#10-%ED%99%94%EB%A9%B4-%EC%B5%9C%EC%A0%81%ED%99%94)
1. [문제 해결](https://www.notion.so/cybecho/Linux-2e01bab9e3f8800fa707efb81b953afb?v=2361bab9e3f8808dbbce000ce422ed7d#11-%EB%AC%B8%EC%A0%9C-%ED%95%B4%EA%B2%B0)
1. [명령어 총정리](https://www.notion.so/cybecho/Linux-2e01bab9e3f8800fa707efb81b953afb?v=2361bab9e3f8808dbbce000ce422ed7d#12-%EB%AA%85%EB%A0%B9%EC%96%B4-%EC%B4%9D%EC%A0%95%EB%A6%AC)
---

## 1. 개요 및 구조

### 작동 원리

```plain text
Android
  └── Termux (터미널 에뮬레이터)
        ├── proot-distro (루팅 없이 Linux 배포판 실행)
        │     └── Debian (Linux 배포판)
        │           └── XFCE (데스크톱 환경)
        ├── Termux:X11 (X11 디스플레이 서버)
        └── PulseAudio (오디오 서버)

```

### 각 구성요소 역할

| 구성요소 | 역할 |
| --- | --- |
| Termux | Android에서 Linux 터미널 환경 제공 |
| proot-distro | 루팅 없이 chroot 방식으로 Linux 배포판 실행 |
| Debian | 실제 Linux 운영체제 |
| XFCE | 경량 데스크톱 환경 (GUI) |
| Termux:X11 | GUI 화면을 Android에 렌더링 |
| PulseAudio | 오디오 출력 처리 |
| fcitx5 | 한글 입력기 |

---

## 2. 사전 준비: 앱 설치

### 중요: Play Store 버전 사용 금지

Play Store의 Termux는 업데이트가 중단되어 제대로 작동하지 않는다. 반드시 GitHub 또는 F-Droid에서 설치해야 한다.

### Termux 설치

GitHub Releases에서 다운로드:

- [https://github.com/termux/termux-app/releases](https://github.com/termux/termux-app/releases)
- 파일명: `termux-app_v0.118.1+github-debug_arm64-v8a.apk`
- arm64-v8a는 대부분의 최신 폰에 해당 (Galaxy S24 FE 포함)
### Termux:X11 설치

GitHub Releases에서 다운로드:

- [https://github.com/termux/termux-x11/releases](https://github.com/termux/termux-x11/releases)
- 파일명: `app-arm64-v8a-debug.apk`
### 설치 시 주의사항

- "출처를 알 수 없는 앱" 설치 허용 필요
- 두 앱 모두 같은 출처(GitHub)에서 받아야 서명이 일치함
---

## 3. Android 시스템 설정

Samsung One UI를 포함한 대부분의 Android는 백그라운드 앱을 공격적으로 종료한다. 이를 방지하지 않으면 GUI 작업 중 세션이 끊긴다.

### 배터리 최적화 제외 (필수)

**Termux 설정:**

1. 설정 > 앱 > Termux
1. 배터리 > "제한 없음" 선택
**Termux:X11 설정:**

1. 설정 > 앱 > Termux:X11
1. 배터리 > "제한 없음" 선택
### 백그라운드 사용 제한 해제

1. 설정 > 배터리 및 디바이스 케어 > 배터리
1. 백그라운드 사용 제한 > 사용 안 함으로 설정하는 앱 없음 확인
1. 또는 Termux, Termux:X11이 목록에 없는지 확인
### 개발자 옵션 설정 (권장)

개발자 옵션 활성화:

1. 설정 > 휴대전화 정보 > 소프트웨어 정보
1. 빌드 번호 7번 연속 탭
개발자 옵션 설정:

1. 설정 > 개발자 옵션
1. "활동 유지 안함" > OFF
1. "백그라운드 프로세스 제한" > 표준 제한
---

## 4. Termux 기본 환경 구성

Termux 앱을 실행하고 다음 명령어를 순서대로 입력한다.

### 저장소 업데이트

```bash
pkg update && pkg upgrade -y

```

최초 실행 시 저장소 선택 화면이 나오면 아무 거나 선택해도 된다.

### X11 저장소 추가

```bash
pkg install x11-repo -y

```

### 필수 패키지 설치

```bash
pkg install proot-distro termux-x11-nightly pulseaudio -y

```

| 패키지 | 용도 |
| --- | --- |
| proot-distro | Linux 배포판 관리 |
| termux-x11-nightly | X11 서버 |
| pulseaudio | 오디오 서버 |

---

## 5. Debian 설치 및 사용자 생성

### Debian 설치

```bash
proot-distro install debian

```

설치에 수 분 소요된다.

### 설치 확인

```bash
proot-distro list

```

debian이 installed로 표시되면 성공이다.

### Debian 진입 (root)

```bash
proot-distro login debian

```

프롬프트가 `root@localhost:~#`로 바뀌면 Debian 내부에 진입한 것이다.

### 기본 패키지 설치

```bash
apt update && apt upgrade -y
apt install sudo locales -y

```

### 로케일 설정 (한글 지원)

```bash
sed -i 's/# en_US.UTF-8/en_US.UTF-8/' /etc/locale.gen
sed -i 's/# ko_KR.UTF-8/ko_KR.UTF-8/' /etc/locale.gen
locale-gen

```

### 사용자 생성

`useradd` 명령어로 사용자를 생성한다 (adduser 패키지가 없을 수 있음):

```bash
useradd -m -s /bin/bash sbu
passwd sbu

```

비밀번호 입력 프롬프트가 나오면 원하는 비밀번호를 두 번 입력한다.

### sudo 권한 부여

```bash
echo "sbu ALL=(ALL:ALL) ALL" >> /etc/sudoers

```

### 사용자 생성 확인

```bash
cat /etc/passwd | grep sbu

```

`sbu:x:1000:1000::/home/sbu:/bin/bash` 형태로 출력되면 성공이다.

### Debian 종료

```bash
exit

```

---

## 6. XFCE 데스크톱 및 한글 환경 설치

### sbu 사용자로 Debian 진입

```bash
proot-distro login debian --user sbu

```

프롬프트가 `sbu@localhost:~$`로 바뀌면 성공이다.

### XFCE 데스크톱 설치

```bash
sudo apt install xfce4 xfce4-goodies xfce4-terminal dbus-x11 -y

```

설치에 10-20분 정도 소요된다.

### 한글 폰트 설치

```bash
sudo apt install fonts-noto-cjk fonts-noto-cjk-extra -y

```

### 한글 입력기 설치

```bash
sudo apt install fcitx5 fcitx5-hangul fcitx5-config-qt im-config -y

```

### 문제 유발 패키지 제거 (권장)

proot 환경에서 불필요하고 에러를 유발하는 패키지들:

```bash
sudo apt remove light-locker xfce4-power-manager xiccd --purge -y

```

### Debian 종료

```bash
exit

```

---

## 7. 환경변수 설정

### sbu 사용자로 Debian 진입

```bash
proot-distro login debian --user sbu

```

### .bashrc에 환경변수 추가

```bash
cat >> ~/.bashrc << 'EOF'

# 한글 환경
export LANG=ko_KR.UTF-8
export LC_ALL=ko_KR.UTF-8

# fcitx5 입력기
export GTK_IM_MODULE=fcitx
export QT_IM_MODULE=fcitx
export XMODIFIERS=@im=fcitx
EOF

```

### Debian 종료

```bash
exit

```

---

## 8. 실행 및 종료 스크립트 작성

Termux에서 다음 스크립트들을 생성한다.

### 실행 스크립트 (start-debian)

```bash
cat > $PREFIX/bin/start-debian << 'EOF'
#!/data/data/com.termux/files/usr/bin/bash

# wake-lock 활성화 (Android가 Termux를 종료하지 않도록)
termux-wake-lock

# 기존 프로세스 정리
pkill -9 -f "termux-x11" 2>/dev/null
pkill -9 -f "termux.x11" 2>/dev/null
pkill -9 -f "pulseaudio" 2>/dev/null
pkill -9 -f "proot" 2>/dev/null
sleep 2

# X11 lock 파일 제거
rm -rf /tmp/.X0-lock 2>/dev/null
rm -rf $PREFIX/tmp/.X11-unix/X0 2>/dev/null

# PulseAudio 시작
pulseaudio --start --load="module-native-protocol-tcp auth-ip-acl=127.0.0.1 auth-anonymous=1" --exit-idle-time=-1

# Termux:X11 시작
termux-x11 :0 -ac &
sleep 3

# Termux:X11 앱 실행
am start --user 0 -n com.termux.x11/com.termux.x11.MainActivity

# Debian XFCE 세션 시작
proot-distro login debian --user sbu --shared-tmp -- bash -c "
    export DISPLAY=:0
    export PULSE_SERVER=127.0.0.1
    export XDG_RUNTIME_DIR=/tmp/runtime-sbu
    export LANG=ko_KR.UTF-8
    export LC_ALL=ko_KR.UTF-8
    export GTK_IM_MODULE=fcitx
    export QT_IM_MODULE=fcitx
    export XMODIFIERS=@im=fcitx
    rm -rf /tmp/.X0-lock 2>/dev/null
    mkdir -p \\$XDG_RUNTIME_DIR
    chmod 700 \\$XDG_RUNTIME_DIR
    fcitx5 -d &
    sleep 1
    dbus-launch --exit-with-session startxfce4
"
EOF
chmod +x $PREFIX/bin/start-debian

```

### 종료 스크립트 (stop-debian)

```bash
cat > $PREFIX/bin/stop-debian << 'EOF'
#!/data/data/com.termux/files/usr/bin/bash

pkill -9 -f "termux-x11"
pkill -9 -f "termux.x11"
pkill -9 -f "pulseaudio"
pkill -9 -f "proot"
pkill -9 -f "xfce"
pkill -9 -f "fcitx"
rm -rf /tmp/.X0-lock 2>/dev/null

# wake-lock 해제
termux-wake-unlock

echo "Debian 세션이 종료되었습니다."
EOF
chmod +x $PREFIX/bin/stop-debian

```

---

## 9. 실행 및 한글 입력 설정

### 실행

Termux에서:

```bash
start-debian

```

Termux:X11 앱이 자동으로 열리며 XFCE 데스크톱이 표시된다.

### 한글 입력 설정 (최초 1회)

1. XFCE 데스크톱에서 터미널 실행
1. `fcitx5-configtool` 입력
1. Input Method 탭에서 + 버튼 클릭
1. "Only Show Current Language" 체크 해제
1. Hangul 검색 후 추가
1. Hangul을 목록 상단으로 이동
### 한/영 전환 키

- Ctrl + Space
- 또는 Shift + Space
### 종료

Termux에서:

```bash
stop-debian

```

또는 XFCE 내에서 로그아웃하면 Termux로 돌아온다.

---

## 10. 화면 최적화

### Termux:X11 앱 설정

Termux:X11 실행 후 왼쪽 상단 메뉴 (세 줄) > Preferences:

| 설정 | 권장값 |
| --- | --- |
| Display resolution mode | scaled |
| Display scale (percent) | 100 |
| Reseed screen while soft keyboard... | ON |

### XFCE DPI 조정

XFCE 데스크톱 내에서:

1. Settings Manager > Appearance > Fonts 탭
1. Custom DPI를 150~180으로 설정
또는 터미널에서:

```bash
xfconf-query -c xsettings -p /Xft/DPI -s 160

```

### 사용 팁

- 가로 모드로 사용하면 데스크톱 비율에 맞아 더 자연스럽다
- 블루투스 키보드/마우스 연결 시 PC와 유사한 경험 가능
---

## 11. 문제 해결

### 세션이 갑자기 종료됨 (signal 9)

원인: Android가 Termux를 백그라운드 앱으로 판단하여 강제 종료

해결:

1. 배터리 최적화에서 Termux, Termux:X11 제외 (3장 참조)
1. 스크립트에 `termux-wake-lock` 포함 확인
1. 개발자 옵션에서 백그라운드 프로세스 제한 해제
### X server already running on display :0

원인: 이전 세션이 제대로 종료되지 않음

해결:

```bash
stop-debian
sleep 2
start-debian

```

### sudo: sbu is not in the sudoers file

원인: sudo 권한이 제대로 설정되지 않음

해결:

```bash
proot-distro login debian
echo "sbu ALL=(ALL:ALL) ALL" >> /etc/sudoers
exit

```

### adduser: command not found

원인: adduser 패키지 미설치

해결: useradd 명령어 사용

```bash
useradd -m -s /bin/bash sbu
passwd sbu

```

### 한글이 깨져서 보임

해결:

```bash
proot-distro login debian --user sbu
sudo apt install fonts-noto-cjk fonts-noto-cjk-extra -y

```

### 한글 입력이 안됨

확인사항:

1. fcitx5-configtool에서 Hangul 추가되었는지 확인
1. 환경변수가 .bashrc에 있는지 확인
1. fcitx5 -d가 실행 중인지 확인
### 검은 화면만 나옴

해결:

```bash
proot-distro login debian --user sbu
sudo apt install dbus-x11 -y

```

### 터미널 실행 안됨

원인: xfce4-terminal 미설치

해결:

```bash
proot-distro login debian --user sbu
sudo apt install xfce4-terminal -y

```

---

## 12. 명령어 총정리

### Termux에서 실행

```bash
# 1. 기본 설정
pkg update && pkg upgrade -y
pkg install x11-repo -y
pkg install proot-distro termux-x11-nightly pulseaudio -y

# 2. Debian 설치
proot-distro install debian

```

### Debian (root)에서 실행

```bash
# Debian 진입
proot-distro login debian

# 패키지 및 로케일 설정
apt update && apt upgrade -y
apt install sudo locales -y
sed -i 's/# en_US.UTF-8/en_US.UTF-8/' /etc/locale.gen
sed -i 's/# ko_KR.UTF-8/ko_KR.UTF-8/' /etc/locale.gen
locale-gen

# 사용자 생성
useradd -m -s /bin/bash sbu
passwd sbu
echo "sbu ALL=(ALL:ALL) ALL" >> /etc/sudoers

# 종료
exit

```

### Debian (sbu)에서 실행

```bash
# Debian 진입
proot-distro login debian --user sbu

# XFCE 및 한글 환경 설치
sudo apt install xfce4 xfce4-goodies xfce4-terminal dbus-x11 -y
sudo apt install fonts-noto-cjk fonts-noto-cjk-extra -y
sudo apt install fcitx5 fcitx5-hangul fcitx5-config-qt im-config -y
sudo apt remove light-locker xfce4-power-manager xiccd --purge -y

# 환경변수 설정
cat >> ~/.bashrc << 'EOF'

export LANG=ko_KR.UTF-8
export LC_ALL=ko_KR.UTF-8
export GTK_IM_MODULE=fcitx
export QT_IM_MODULE=fcitx
export XMODIFIERS=@im=fcitx
EOF

# 종료
exit

```

### 실행 스크립트 생성 (Termux)

```bash
cat > $PREFIX/bin/start-debian << 'EOF'
#!/data/data/com.termux/files/usr/bin/bash
termux-wake-lock
pkill -9 -f "termux-x11" 2>/dev/null
pkill -9 -f "termux.x11" 2>/dev/null
pkill -9 -f "pulseaudio" 2>/dev/null
pkill -9 -f "proot" 2>/dev/null
sleep 2
rm -rf /tmp/.X0-lock 2>/dev/null
rm -rf $PREFIX/tmp/.X11-unix/X0 2>/dev/null
pulseaudio --start --load="module-native-protocol-tcp auth-ip-acl=127.0.0.1 auth-anonymous=1" --exit-idle-time=-1
termux-x11 :0 -ac &
sleep 3
am start --user 0 -n com.termux.x11/com.termux.x11.MainActivity
proot-distro login debian --user sbu --shared-tmp -- bash -c "
    export DISPLAY=:0
    export PULSE_SERVER=127.0.0.1
    export XDG_RUNTIME_DIR=/tmp/runtime-sbu
    export LANG=ko_KR.UTF-8
    export LC_ALL=ko_KR.UTF-8
    export GTK_IM_MODULE=fcitx
    export QT_IM_MODULE=fcitx
    export XMODIFIERS=@im=fcitx
    rm -rf /tmp/.X0-lock 2>/dev/null
    mkdir -p \\$XDG_RUNTIME_DIR
    chmod 700 \\$XDG_RUNTIME_DIR
    fcitx5 -d &
    sleep 1
    dbus-launch --exit-with-session startxfce4
"
EOF
chmod +x $PREFIX/bin/start-debian

```

### 종료 스크립트 생성 (Termux)

```bash
cat > $PREFIX/bin/stop-debian << 'EOF'
#!/data/data/com.termux/files/usr/bin/bash
pkill -9 -f "termux-x11"
pkill -9 -f "termux.x11"
pkill -9 -f "pulseaudio"
pkill -9 -f "proot"
pkill -9 -f "xfce"
pkill -9 -f "fcitx"
rm -rf /tmp/.X0-lock 2>/dev/null
termux-wake-unlock
echo "Debian 세션이 종료되었습니다."
EOF
chmod +x $PREFIX/bin/stop-debian

```

### 일상 사용

```bash
# 시작
start-debian

# 종료
stop-debian

```

---

## 부록: 추가 소프트웨어 설치 예시

Debian 내부에서 일반적인 apt 명령어로 소프트웨어 설치 가능:

```bash
# 웹 브라우저
sudo apt install firefox-esr -y

# 텍스트 에디터
sudo apt install gedit -y

# 파일 관리자 (이미 설치됨)
sudo apt install thunar -y

# 오피스
sudo apt install libreoffice -y

# 개발 도구
sudo apt install build-essential git -y

# Python
sudo apt install python3 python3-pip -y

```

---

이 가이드를 따라하면 Android 기기에서 완전한 Linux 데스크톱 환경을 사용할 수 있다.


