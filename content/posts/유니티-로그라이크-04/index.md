---
title: "유니티 로그라이크 04"
date: 2023-03-03T00:00:00.000Z
draft: false
tags: ["C#","UNITY"]
series: ["Unity Game Clones"]
description: "유니티 로그라이크 게임 개발에 관한 내용으로, 플레이어의 이동 방향에 따라 시선을 바꾸는 코드 구현, 애니메이션 제작 방법, 애니메이터 오버라이드 활용법 등을 다루고 있다. 애니메이션의 속도를 조절하기 위해 magnitude를 사용하고, 애니메이션 트리거와 파라미터 설정에 대한 설명도 포함되어 있다."
featured_image: "image_85d53a7ff519038dfc405b7b.webp"
notion_id: "324a28ab-6122-422d-ae6e-e989ed1148c0"
---

# 유니티 로그라이크 04

> **Summary**
> 유니티 로그라이크 게임 개발에 관한 내용으로, 플레이어의 이동 방향에 따라 시선을 바꾸는 코드 구현, 애니메이션 제작 방법, 애니메이터 오버라이드 활용법 등을 다루고 있다. 애니메이션의 속도를 조절하기 위해 magnitude를 사용하고, 애니메이션 트리거와 파라미터 설정에 대한 설명도 포함되어 있다.

---

🎥 [동영상 보기](https://www.youtube.com/watch?v=vizfd1TeRMI&list=PLO-mt5Iu5TeZF8xMHqtT_DhAPKmjF6i3x&index=5)

![Image](image_85d53a7ff519038dfc405b7b.webp)

> 🔥 **플레이어가 이동방향에맞게 시선을 바꾸는 코드를 구현해보자**
> ![Image](image_c5e675def099e13131b2dcd1.webp)
>
> ```c#
> //Player.cs
>
> SpriteRenderer spriter;
>
> void LateUpdate()
>     {
>         if (inputVec.x != 0)
>         {
>             //좌측으로 이동하면 x는 - 값이 되니까 spriter.flipX는 true값이 된다
>             //우측으로 이동하면 좌표상 x는 +가 되니까 true값을 가지며 기존대로 우측을 바라본다
>             **spriter.flipX = inputVec.x < 0;**
>         }
>     }
> ```
>
> > 🔥 **LateUpdater? : 프레임이 종료 되기 전 실행되는 매프레임 함수(생명주기)**
>
>

> 🔥 **플레이어의 애니메이션을 직접 만들어보자**
> ![Image](image_c9ed83b3285701889e13d1f7.webp)
>
> > 🔥 **Unity 파일 이름의 "Ac" 접두어는 "Asset Collection"을 의미합니다. Unity는 이 접두사를 사용하여 파일이 프로젝트에서 함께 사용되는 자산 집합인 자산 컬렉션의 일부임을 나타냅니다. Unity는 일관된 명명 규칙을 사용하여 개발자가 프로젝트 파일을 보다 쉽게 구성하고 관리할 수 있도록 합니다. 또한 "Ac" 접두사는 Unity가 에셋 컬렉션 파일을 프로젝트에서 사용되는 다른 유형의 파일과 구별하는 데 도움이 됩니다.**
> > ![Image](image_a79b195a1fb58219beb28295.webp)
> >
> >
>
> ![Image](image_2d19eca73c06185c835250ff.webp)
>
> ![Image](image_1de3b4a72019a86eaf598f17.webp)
>
> ![Image](image_17419464f9768a31616e77d0.webp)
>
> ![Image](image_72c8f1266e256698d45a53b8.webp)
>
> > 🔥 **What is Has Exit TIme?**
> > ![Image](image_448430b9c3a9f2984803a989.webp)
> >
> >
>
> ```c#
> using System.Collections;
> using System.Collections.Generic;
> using UnityEngine;
> using UnityEngine.InputSystem; //새롭게 설치한 Player Input System 을 사용하기 위해 임포트
>
> public class Player : MonoBehaviour
> {
>     public Vector2 inputVec;
>     public float speed;
>     Rigidbody2D rigid;
>     SpriteRenderer spriter;
>     **Animator anim;**
>
>     void Awake()
>     {
>         rigid = GetComponent<Rigidbody2D>();
>         spriter = GetComponent<SpriteRenderer>();
>         **anim = GetComponent<Animator>();**
>     }
>
> ...
> ...
> ...
>
>     void LateUpdate()
>     {
>         **//magnitude : 순수하게 크기만 가지고있는 속성
>         //움직이기만 하면 애니메이션이 작동되는거니까 Speed에 단순한 움직임값만 넣어주는것
>         anim.SetFloat("Speed", inputVec.magnitude);**
>
> ...
> ```
>
> > 🔥 ****magnitude **을 사용함으로서 움직일때 얻는 값을 얻을 수 있음
> Animator에서 Speed는 값이 0.01보다 크면 실행되게했으니 굳이 inputVec.x or y 가져와서 하나하나 할 필요 없이 magnitude를 사용한다**
>
>

> 🔥 ****애니메이션 재활용하는 애니메이터 오버라이드를 알아보자****
> ![Image](image_2e2644498ad21c91f90880a5.webp)
>
> ![Image](image_d043280e563920f988ecd7fd.webp)
>
> > 🔥 **애니메이션 폴더에서 Animator Override를 생성해준다**
> > ![Image](image_d52650b8370c065f40c1c924.webp)
> >
> >
>
> ![Image](image_fbc5e8cf7b98930845a3b4cf.webp)
>
> ![Image](image_cfcd3ed8cc4c140512ec8554.webp)
>
> ![Image](image_b90837ed081ffa85ba83b31a.webp)
>
>

