---
title: "Ubuntu에 C++ 세팅"
date: 2023-09-18T00:00:00.000Z
draft: false
tags: ["ubuntu"]
series: ["Let's Linux!"]
description: "Ubuntu에서 C++ 개발 환경을 설정하는 방법: apt 업데이트 후 g++ 또는 build-essential 설치, CMake 설치, VSCode에서 C/C++ 확장 설치 및 설정, tasks.json 파일 생성 및 단축키 설정을 포함합니다."
featured_image: "image_b9df3a6d1fe8d5f79a95c8c8.webp"
notion_id: "32b957a2-d119-4fa9-89e5-e4d722ed4dbd"
---

# Ubuntu에 C++ 세팅

> **Summary**
> Ubuntu에서 C++ 개발 환경을 설정하는 방법: apt 업데이트 후 g++ 또는 build-essential 설치, CMake 설치, VSCode에서 C/C++ 확장 설치 및 설정, tasks.json 파일 생성 및 단축키 설정을 포함합니다.

---

> 💡 **목차**
> ---
>
>
>


🔗 [https://roytravel.tistory.com/381](https://roytravel.tistory.com/381)

🔗 [https://wikidocs.net/205073](https://wikidocs.net/205073)


> 💡 **목차**
> ---
>
>

# Terminal에서 C++ 및 CMake 설치

### apt 업데이트

```shell
sudo apt update
sudo apt upgrade
```

### 두 방법 중 하나 선택하여 설치

```shell
sudo apt install g++
```

```shell
sudo apt install build-essential
```


대부분의 경우, sudo apt install build-essential 명령을 사용하는 것이 더 편리하며, C++ 개발 환경을 한 번에 설정할 수 있습니다. 이 명령을 사용하면 필수 도구뿐만 아니라 다른 유용한 도구도 함께 설치됩니다.


### 설치 확인

```shell
which c++
```


### CMake 설치

```shell
sudo apt install cmake
```


# VSCode에서 C/C++ extension 설치

![Image](image_b9df3a6d1fe8d5f79a95c8c8.webp)

3. Ctrl + Shift + P로 구성 편집(UI) 선택

![Image](image_cecabf1270040594d432d17f.webp)

4. 컴파일러 선택 (C: gcc, C++: g++)

![Image](image_ceb4bdaf816afb9e09d6daa3.webp)

5. IntelliSense 모드

![Image](image_75caa7789f6ef7c34456dafd.webp)

6. 설정파일 확인

- 위 설정한 값들이 아래 json 파일 형태로 저장됨을 확인
![Image](image_e1861f0c25896554db12085d.webp)

7. 템플릿에서 task.json 파일 만들기

- 터미널 → 작업 구성 → 템플릿에서 tasks.json 파일 만들기 → Others
![Image](image_9e8a9b5b4ef952a5f974ef49.webp)

![Image](image_c27e849b518cd5af548cb0e1.webp)

![Image](image_7e3064cf616c454c19a48391.webp)

![Image](image_16167597f57538374c91c653.webp)

8. 코드 복사 수정

- tasks.json에 아래 내용 복사 붙여넣기
```html
{
    "version": "2.0.0",
    "runner": "terminal",
    "type": "shell",
    "echoCommand": true,
    "presentation" : { "reveal": "always" },
    "tasks": [
          //C++ 컴파일
          {
            "label": "save and compile for C++",
            "command": "g++",
            "args": [
                "${file}",
                "-o",
                "${fileDirname}/${fileBasenameNoExtension}"
            ],
            "group": "build",

            //컴파일시 에러를 편집기에 반영
            //참고:   https://code.visualstudio.com/docs/editor/tasks#_defining-a-problem-matcher

            "problemMatcher": {
                "fileLocation": [
                    "relative",
                    "${workspaceRoot}"
                ],
                "pattern": {
                    // The regular expression.
                  //Example to match: helloWorld.c:5:3: warning: implicit declaration of function 'prinft'
                    "regexp": "^(.*):(\\d+):(\\d+):\\s+(warning error):\\s+(.*)$",
                    "file": 1,
                    "line": 2,
                    "column": 3,
                    "severity": 4,
                    "message": 5
                }
            }
        },
        //C 컴파일
        {
            "label": "save and compile for C",
            "command": "gcc",
            "args": [
                "${file}",
                "-o",
                "${fileDirname}/${fileBasenameNoExtension}"
            ],
            "group": "build",

            //컴파일시 에러를 편집기에 반영
            //참고:   https://code.visualstudio.com/docs/editor/tasks#_defining-a-problem-matcher

            "problemMatcher": {
                "fileLocation": [
                    "relative",
                    "${workspaceRoot}"
                ],
                "pattern": {
                    // The regular expression.
                  //Example to match: helloWorld.c:5:3: warning: implicit declaration of function 'prinft'
                    "regexp": "^(.*):(\\d+):(\\d+):\\s+(warning error):\\s+(.*)$",
                    "file": 1,
                    "line": 2,
                    "column": 3,
                    "severity": 4,
                    "message": 5
                }
            }
        },
        // 바이너리 실행(Ubuntu)
        {
            "label": "execute",
            "command": "${fileDirname}/${fileBasenameNoExtension}",
            "group": "test"
        }
        // 바이너리 실행(Windows)
        // {
        //     "label": "execute",
        //     "command": "cmd",
        //     "group": "test",
        //     "args": [
        //         "/C", "${fileDirname}\\${fileBasenameNoExtension}"
        //     ]

        // }
    ]
}
```

9. 단축키 설정

- 파일 → 기본 설정 → 바로 가기 키 [Ctrl+K, Ctrl+S]
![Image](image_405662b57b1cba6adf4914e3.webp)

우측 상단 마우스 포인터가 가리키는 아이콘 클릭

![Image](image_fa31b2ea87c6bc6ca7e72c69.webp)

빈 파일 확인

![Image](image_ad829847d5cde5af721eec0a.webp)

아래 내용 복사 붙여넣기

```html
// 키 바인딩을 이 파일에 넣어서 기본값을 덮어씁니다.
[
    //컴파일
    { "key": "ctrl+alt+c", "command": "workbench.action.tasks.build" },

    //실행
    { "key": "ctrl+alt+r", "command": "workbench.action.tasks.test" }
]
```

![Image](image_73d99694093be3f906f9bcc7.webp)

Ctrl + Alt + C

![Image](image_b6dc53eb0ea10d6a92eb10ed.webp)

save and compile for C++ 선택

![Image](image_657255f5a0807d30998b2f9c.webp)

Ctrl + Alt + R

![Image](image_430981da9c1744aeeb402ae8.webp)

