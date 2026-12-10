---
title: "URL Co-Pilot Ver1 : 다모아 사이보그화"
date: 2023-02-16T00:00:00.000Z
draft: false
tags: ["Python"]
series: ["Let's Macro"]
description: "URL Co-Pilot은 키 매핑을 활용해 웹사이트 이동을 반자동화하는 파이썬 프로그램입니다. 프로그램 재시작, 최상위 창 설정, 모니터 해상도 확인 방법과 아이콘을 포함한 실행 파일 빌드 명령을 소개합니다."
featured_image: "image_e9af06b34086cd0369b9eb58.webp"
notion_id: "f3776e74-adb9-4a5b-a8bd-baecbc987170"
---

# URL Co-Pilot Ver1 : 다모아 사이보그화

> **Summary**
> URL Co-Pilot은 키 매핑을 활용해 웹사이트 이동을 반자동화하는 파이썬 프로그램입니다. 프로그램 재시작, 최상위 창 설정, 모니터 해상도 확인 방법과 아이콘을 포함한 실행 파일 빌드 명령을 소개합니다.

---

🔗 [https://github.com/HelloZOOO/URL-co-pilot](https://github.com/HelloZOOO/URL-co-pilot)

GitHub 저장소: [https://github.com/HelloZOOO/URL-co-pilot](https://github.com/HelloZOOO/URL-co-pilot)

![Image](image_e9af06b34086cd0369b9eb58.webp)

```python
#아이콘 포함하여 빌드하기

pyinstaller -F -w -n=URLcopilot --icon=./icon2.ico --onefile HalfAuto_UrlCopiler.py
```

> 🔥 **참고 코드**
> 🔗 [https://insubkim.tistory.com/68](https://insubkim.tistory.com/68)
>
> ```python
> import os
> import sys
>
> def restart():
>     os.execl(sys.executable, sys.executable, *sys.argv)
>
> print("Program Started")
>
> y_or_n = input("Are you gonna restart the program? y/n\n")
>
> if y_or_n == "y":
> 	restart()
> ```
>
> ---
>
> 🔗 [https://amureo.tistory.com/30](https://amureo.tistory.com/30)
>
> ```python
> from tkinter import *
>
> tk = Tk()
>
> tk.wm_attributes("-topmost", 1)
> ```
>
> ---
>
> 🔗 [https://www.delftstack.com/ko/howto/python/python-get-screen-size/](https://www.delftstack.com/ko/howto/python/python-get-screen-size/)
>
> ```python
> from tkinter import *
>
> root = Tk()
>
> monitor_height = root.winfo_screenheight()
> monitor_width = root.winfo_screenwidth()
>
> print("width x height = %d x %d (pixels)" %(monitor_width, monitor_height))
> mainloop()
> ```
>
>


