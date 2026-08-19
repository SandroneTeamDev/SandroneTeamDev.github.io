# SandroneTeamDev

> **We are SandroneTeam, a group of passionate student enthusiasts who specialize in developing ROMs for new Xiaomi devices.**

<p align="center">
  <img src="https://avatars.githubusercontent.com/u/317933257?s=280&v=4" alt="SandroneTeamDev Logo" width="120" height="120" style="border-radius: 50%;">
</p>

<p align="center">
  <a href="https://b23.tv/iMfSMLz"><img src="https://img.shields.io/badge/Bilibili-%E5%85%B3%E6%B3%A8%E6%88%91%E4%BB%AC-brightgreen?style=for-the-badge&logo=bilibili" alt="Bilibili"></a>
  <a href="https://qm.qq.com/q/Oar2N9chqu"><img src="https://img.shields.io/badge/QQ%E7%BE%A4-%E5%8A%A0%E5%85%A5%E8%81%8A%E5%A4%A9-blue?style=for-the-badge&logo=tencent-qq" alt="QQ Group"></a>
  <a href="https://github.com/SandroneTeamDev?tab=followers"><img src="https://img.shields.io/github/followers/SandroneTeamDev?style=for-the-badge&logo=github" alt="Followers"></a>
</p>

---

## 目录

- [关于团队](#关于团队)
- [项目介绍](#项目介绍)
- [安卓移植基本常识](#安卓移植基本常识)
- [联系我们](#联系我们)

---

## 关于团队

SandroneTeam 是一群热爱 Android 定制生态的学生开发者组成的技术团队。我们专注于为小米（Xiaomi / Redmi / POCO）新设备移植和开发 ROM，致力于将最新的 Android 功能和内核优化带到更多设备上。

### 我们的理念

- **开源共享** — 所有项目均遵循 GPL-3.0 协议，代码完全公开透明
- **技术驱动** — 深入研究内核编译、驱动适配、Init 脚本调优等底层技术
- **社区共建** — 欢迎所有对 Android 移植感兴趣的同学加入讨论、提交 PR

### 团队技能栈

| 领域 | 技术方向 |
|------|---------|
| 内核编译 | Kernel Build、Defconfig 调优、Clang/GCC 交叉编译 |
| ROM 移植 | Device Tree、Vendor 拆分、Boot.img 打包 |
| 驱动适配 | DLKM（动态内核加载模块）、KMI 兼容性检查 |
| 系统优化 | Init 脚本、Prop 调优、性能/功耗平衡 |

---

## 项目介绍

### SandroneKernelBuildProject

[![Stars](https://img.shields.io/github/stars/SandroneTeamDev/SandroneKernelBuildProject?style=flat-square)](https://github.com/SandroneTeamDev/SandroneKernelBuildProject/stargazers)
[![License](https://img.shields.io/github/license/SandroneTeamDev/SandroneKernelBuildProject?style=flat-square)](https://github.com/SandroneTeamDev/SandroneKernelBuildProject/blob/main/LICENSE)

A Kernel Build for SandroneRomsPort Devices — To Support New Patch For Older Devices And Optimize New Devices.

本项目提供针对 Sandrone ROM 移植设备的内核编译工具和脚本，支持为旧设备引入新补丁，并为新设备优化内核配置。

**核心功能：**

- 自动化内核编译流程（CI/CD 集成）
- 多设备 Defconfig 管理
- Clang 17 / GCC 13 交叉编译工具链
- 基于 GKI 2.0 架构的内核构建

---

### SandroneRomsInitLibrary

[![Stars](https://img.shields.io/github/stars/SandroneTeamDev/SandroneRomsInitLibrary?style=flat-square)](https://github.com/SandroneTeamDev/SandroneRomsInitLibrary/stargazers)
[![License](https://img.shields.io/github/license/SandroneTeamDev/SandroneRomsInitLibrary?style=flat-square)](https://github.com/SandroneTeamDev/SandroneRomsInitLibrary/blob/main/LICENSE)

Collect and organize different Init three-piece sets suitable for different platforms and different Android versions.

本项目收集并整理了适用于不同平台（Qualcomm / MediaTek / Dimensity）和不同 Android 版本的 Init "三件套"（init.rc / init.usb.configfs.rc / ueventd.rc），方便移植时直接取用。

**目录结构：**

| 目录 | 适用平台 | Android 版本 |
|------|---------|-------------|
| qcom/ | Qualcomm Snapdragon | 11~15 |
| mediatek/ | MediaTek Dimensity/Helio | 12~15 |
| common/ | 通用模板 | 所有版本 |

---

### SandroneRecoveryBuildProject

[![Stars](https://img.shields.io/github/stars/SandroneTeamDev/SandroneRecoveryBuildProject?style=flat-square)](https://github.com/SandroneTeamDev/SandroneRecoveryBuildProject/stargazers)
[![License](https://img.shields.io/github/license/SandroneTeamDev/SandroneRecoveryBuildProject?style=flat-square)](https://github.com/SandroneTeamDev/SandroneRecoveryBuildProject/blob/main/LICENSE)

Recovery Build Project — 自动化编译 TWRP / OrangeFox 等第三方 Recovery 镜像。

支持基于 Device Tree 自动配置 Recovery 编译参数，适配小米设备的私有分区方案。

---

### SandroneTeamDev.github.io

[![Stars](https://img.shields.io/github/stars/SandroneTeamDev/SandroneTeamDev.github.io?style=flat-square)](https://github.com/SandroneTeamDev/SandroneTeamDev.github.io/stargazers)

SandroneTeamDev 官方网站首页（即本仓库）。

---

## 安卓移植基本常识

> 以下内容为 Android ROM 移植的基础知识整理，适合刚接触移植的新手同学阅读。

### 1. 什么是 ROM 移植？

ROM 移植（Porting）是指将一个设备（Source Device）的 Android 系统文件（Vendor / Kernel / DTB 等）适配到另一个设备（Target Device）上运行的过程。核心目标是让目标设备能够正常开机并运行完整的 Android 系统。

### 2. 移植前的必备知识

#### 2.1 内核版本与 KMI

- **KMI（Kernel Module Interface）** 是内核与驱动模块之间的"契约"
- 只要 KMI 版本不变，SubLevel 可以随意升级
- KMI 格式：`主版本.次版本-android版本-代系`，如 `5.10-android12-9`
- 升级内核大版本（如 5.10 → 6.1）时需检查 KMI 代系是否变化

#### 2.2 GKI（Generic Kernel Image）

| 特性 | GKI 1.0 | GKI 2.0 |
|------|---------|---------|
| 内核来源 | OEM 自定义内核（AOSP 下游） | 直接使用 Google AOSP 上游内核 |
| 驱动位置 | 与内核紧耦合 | 拆分为 Vendor DLKM（动态加载模块） |
| 升级难度 | 高（需处理大量冲突） | 低（驱动与内核解耦） |

判断方法：内核 suffix 以 `g` 开头（如 `5.10.101-android12-9-g30979850fc20`）即为 Google 编译的 GKI 内核。

#### 2.3 设备树（Device Tree / DTB）

- DTB 文件描述了设备的硬件信息（内存布局、分区表、外设等）
- 移植时通常需要为目标设备准备对应的 DTB 或 DTS 文件
- 小米设备常见分区：`dtb`, `dtbo`, `vendor_boot`

### 3. 移植基本流程

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  1. 收集源码  │ →  │  2. 配置设备树  │ →  │  3. 编译内核   │ →  │  4. 打包ROM   │
│  (Kernel/DT)  │    │  (DeviceTree)  │    │  (Build)     │    │  (Packaging)  │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
         ↓                                              ↓
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  5. 刷入测试  │ ←  │  6. 调试修复  │ ←  │  7. VTS验证   │ ←  │  8. 提交PR    │
│  (Flash/Test) │    │  (Debug)     │    │  (Verify)    │    │  (Submit)    │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
```

### 4. 常见问题排查

| 问题现象 | 可能原因 | 排查方向 |
|---------|---------|---------|
| 卡 Logo / Bootloop | Vendor 与内核不兼容 | 检查 KMI 版本、ABI 符号 |
| 无法开机 | DTB 配置错误 | 核对内存分区、设备树节点 |
| 驱动加载失败 | DLKM 符号缺失 | 运行 ABI 监控脚本检查符号表 |
| 安全补丁回滚失败 | 防回滚机制 | 确保补丁级别不低于当前系统 |

### 5. 推荐工具

- **Kernel Build**：使用 Clang 17 + LLD 链接器，配合 AOSP 预构建工具链
- **设备树编辑**：DeviceTree Compiler（DTC）、DTS 编辑器
- **打包工具**：mkbootimg、Android Image Kitchen、MagiskBoot
- **调试工具**：logcat、dmesg、adb shell

---

## 联系我们

- **Bilibili**：[b23.tv/iMfSMLz](https://b23.tv/iMfSMLz)
- **QQ 群**：[加入讨论](https://qm.qq.com/q/Oar2N9chqu)
- **GitHub**：[github.com/SandroneTeamDev](https://github.com/SandroneTeamDev)

---

<p align="center">
  <sub>Built with ❤️ by <b>SandroneTeam</b> — Powered by Open Source</sub>
</p>
<!-- 把这段代码放在 index.md 的最底下 -->

<!-- 引入刚才写的 CSS -->
<link rel="stylesheet" href="/assets/style.css">

<!-- 切换按钮 -->
<button id="theme-toggle" title="切换深色模式">🌙</button>

<script>
  // 1. 检查用户之前的选择或系统偏好
  const toggleButton = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme');
  
  // 如果之前保存过 dark，或者系统偏好是 dark，则应用深色
  if (currentTheme === 'dark' || (!currentTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.setAttribute('data-theme', 'dark');
    toggleButton.innerText = '☀️';
  }

  // 2. 点击按钮时的逻辑
  toggleButton.addEventListener('click', function() {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
      toggleButton.innerText = '🌙';
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      toggleButton.innerText = '☀️';
    }
  });
</script>
