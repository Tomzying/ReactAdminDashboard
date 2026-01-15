# 🚀 React Admin Dashboard

一个基于 React + Material UI 构建的企业级后台管理系统  
An enterprise-level admin dashboard built with React and Material UI

---

## 📌 项目概述 | Project Overview

![Dashboard Preview](public/DashBoard.png)

### 中文简介

本项目是一个从零开始构建的企业级 React 后台管理系统，涵盖真实业务中常见的功能模块，包括数据管理、表单校验、日程安排与数据可视化等。

**主要功能包括：**
- 📊 高级数据表格（MUI DataGrid）
- 📝 表单校验（Formik + Yup）
- 📅 日历管理（FullCalendar）
- 📈 数据可视化（Nivo Charts）
- 🌗 主题系统（深色 / 浅色模式）
- 🧭 路由系统与侧边栏导航

**适用场景：**
- 前端初学者进行系统性学习
- React 进阶开发者参考项目架构
- 企业级后台项目或作品集展示

---

### English Overview

This project is a fully-featured **React Admin Dashboard built from scratch**, designed to demonstrate real-world, enterprise-level frontend development practices.

**Key features include:**
- 📊 Advanced data tables using MUI DataGrid
- 📝 Robust form validation with Formik and Yup
- 📅 Calendar and event management via FullCalendar
- 📈 Interactive data visualization with Nivo Charts
- 🌗 Global dark / light theme switching
- 🧭 Routing system with collapsible sidebar navigation

**Suitable for:**
- Frontend beginners seeking a complete learning project
- Intermediate React developers studying scalable architecture
- Portfolio or enterprise admin dashboard showcases

---

## 🎥 教程来源 | Tutorial Source

### 中文说明

本项目基于以下 YouTube 教程实现，完整覆盖从项目初始化到最终仪表盘搭建的全过程：

🔗 **YouTube 教程链接**  
[YouTube Tutorial](https://www.youtube.com/watch?v=wYpCWwD1oz0&list=LL&index=20)

该教程由经验丰富的前端技术主管讲解，重点涵盖 React 架构设计、Context API 使用、主题系统搭建以及企业级组件选型。

---

### English Description

This project follows the best practices demonstrated in the following YouTube tutorial:

🔗 **YouTube Tutorial**  
[YouTube Tutorial](https://www.youtube.com/watch?v=wYpCWwD1oz0&list=LL&index=20)

The tutorial is presented by an experienced Front-end Tech Lead and covers React architecture, Context API usage, theme systems, and enterprise-level component design.

---

## 🧱 技术栈 | Tech Stack

| 分类 | 技术 |
|------|------|
| **框架 / Framework** | React, React Router v6 |
| **UI 库 / UI Library** | Material UI (MUI), MUI DataGrid |
| **主题 / Theme** | Context API + useMemo |
| **表单 / Forms** | Formik + Yup Validation |
| **图表 / Charts** | Nivo (Bar, Line, Pie, Geography) |
| **日历 / Calendar** | FullCalendar (Month / Week / Day / List views) |
| **侧边栏 / Sidebar** | react-pro-sidebar |

---

## 📂 项目结构 | Project Structure

```text
src/
├── components/              # 可重用组件 / Reusable components
│   ├── BarChart.jsx
│   ├── LineChart.jsx
│   ├── PieChart.jsx
│   ├── GeographyChart.jsx
│   ├── Header.jsx
│   ├── ProgressCircle.jsx
│   └── StatBox.jsx
│
├── scenes/                  # 页面级模块 / Page-level modules
│   ├── dashboard/
│   ├── team/
│   ├── contacts/
│   ├── invoices/
│   ├── form/
│   ├── calendar/
│   ├── faq/
│   ├── charts/
│   └── geography/
│
├── data/                    # 模拟数据 / Mock data
│   ├── mockData.js
│   └── mockGeoFeatures.js
│
├── theme.js                 # 全局主题 / Global theme configuration
├── App.js
└── index.js
```

架构说明（中文）  
采用按功能组织的结构（Ducks Pattern），减少嵌套层级，提高可读性和可维护性。

Architecture (English)  
The project follows a feature-based (Ducks) architecture to minimize deep nesting and improve maintainability.

---

✨ 主要功能 | Key Features

### 📊 数据表格 | Advanced Data Grid
- 排序、过滤、密度控制
- 列显示/隐藏
- CSV 导出
- 自定义单元格渲染（角色、状态）

Advanced table features including sorting, filtering, column visibility, export, and custom cell rendering.

---

### 📝 表单系统 | Form System
- 必填、邮箱、手机号校验
- 实时错误反馈
- 基于 Formik + Yup 实现

Built with Formik and Yup, providing real-time validation and user-friendly error handling.

---

### 📅 日历管理 | Calendar Management
- 创建、拖动、删除事件
- Month / Week / Day / List 多视图支持

Interactive calendar with event creation, drag-and-drop, deletion, and multiple view modes.

---

### 📈 数据可视化 | Data Visualization
- 响应式图表
- 暗色 / 亮色主题适配
- 世界地图可视化

Responsive charts with full dark/light theme support and geographic data visualization.

---

### 🌗 主题系统 | Theme System
- 一键切换深色 / 浅色模式
- 统一的颜色 Token 管理
- 全局字体与排版控制

Global theme system with toggleable dark/light mode and centralized color & typography tokens.

---

## ▶️ 开始使用 | Getting Started

### 安装依赖 / Install dependencies
```bash
npm install
```

### 启动开发服务器 / Start development server
```bash
npm start
```

访问地址 / Open in browser:  
[http://localhost:3000](http://localhost:3000)

---

## 🎯 适合人群 | Who Is This For?
- ✅ React 初学者（完整实战项目）
- ✅ 前端开发者学习可扩展架构
- ✅ 求职者构建专业作品集
- ✅ 学生课程设计 / 大作业

---

## 📌 注意事项与未来扩展 | Notes & Future Enhancements

### 当前状态
- 使用 Mock 数据实现功能演示

### 可扩展方向
- 用户认证与登录系统
- 基于角色的权限控制
- 响应式布局优化
- 后端 API 集成

---

## 🙌 致谢 | Credits
- 教程作者 / Tutorial: YouTube Front-end Tech Lead
- 核心库 / Libraries: Material UI, Nivo Charts, FullCalendar

---
