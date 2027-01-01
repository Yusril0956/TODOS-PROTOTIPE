---
name: 'TODOS'
description: 'Pure monochrome dark-mode design system for the TODOS Android productivity app, centered on high-contrast typography, deep obsidian surfaces, and a floating capsule navigation shell.'
title: 'TODOS — Monochrome Design System'
version: 2.0.0
colors:
  primary: '#ffffff'
  on-primary: '#090909'
  primary-hover: '#e2e2e2'
  primary-container: '#e2e2e2'
  on-primary-container: '#1a1c1c'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  secondary: '#c7c6c6'
  on-secondary: '#2f3131'
  secondary-container: '#484949'
  on-secondary-container: '#b8b8b8'
  tertiary: '#ffffff'
  on-tertiary: '#342f2d'
  tertiary-container: '#eae1dd'
  on-tertiary-container: '#696360'
  background: '#090909'
  background-main: '#090909'
  background-secondary: '#111111'
  on-background: '#f5f5f5'
  surface: '#191919'
  surface-elevated: '#222222'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-variant: '#353534'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c8'
  text-primary: '#f5f5f5'
  text-secondary: '#a0a0a0'
  text-muted: '#8e8e8e'
  border: '#262626'
  border-subtle: '#303030'
  outline: '#8e9192'
  outline-variant: '#444748'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  success: '#10b981'
  neutral: '#121315'
  accent: '#f5f5f5'
typography:
  display-lg:
    fontFamily: 'Manrope'
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.16
  display-lg-mobile:
    fontFamily: 'Manrope'
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
  headline-lg:
    fontFamily: 'Manrope'
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
  headline-md:
    fontFamily: 'Manrope'
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.28
  headline-sm:
    fontFamily: 'Manrope'
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.33
  title-lg:
    fontFamily: 'Manrope'
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.4
  title-md:
    fontFamily: 'Manrope'
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
  title-sm:
    fontFamily: 'Manrope'
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.43
  body-lg:
    fontFamily: 'Manrope'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-md:
    fontFamily: 'Manrope'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  body-sm:
    fontFamily: 'Manrope'
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
  label-lg:
    fontFamily: 'Manrope'
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.43
  label-md:
    fontFamily: 'Manrope'
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.33
  label-sm:
    fontFamily: 'Manrope'
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.45
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px
spacing:
  unit: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
motion:
  fast:
    duration: 150ms
    timingFunction: ease-out
  standard:
    duration: 250ms
    timingFunction: ease-in-out
---

# TODOS — Monochrome Design System

## Overview
A pure monochrome dark-mode design system for the TODOS Android productivity application. Built on deep obsidian canvases (`#090909`), stepped neutral surfaces (`#111111`, `#191919`, `#222222`), crisp `#F5F5F5` / `#FFFFFF` primary foregrounds, and `Manrope` typography.

## Colors
- **Primary**: `#ffffff` (High-contrast primary actions, active pills, key icons)
- **On-Primary**: `#090909` (Text and icons placed on `#ffffff` buttons/pills)
- **Background Main**: `#090909` (Primary screen canvas)
- **Background Secondary**: `#111111` (Floating navigation dock, secondary panels)
- **Surface**: `#191919` (Default card and list item container)
- **Surface Elevated**: `#222222` (Active nav pill, raised cards, interactive hover states)
- **Border Subtle**: `#303030` (Hairline card borders, dividers)
- **Border**: `#262626` (Navigation capsule border, subtle structural frames)
- **Text Primary**: `#f5f5f5` (Headings, task titles, primary content)
- **Text Secondary**: `#a0a0a0` (Subtitles, metadata, inactive icons)
- **Text Muted**: `#8e8e8e` (Timestamps, placeholders, disabled states)
- **Error**: `#ffb4ab` (Destructive actions, validation errors)
- **Success**: `#10b981` (Completed states, positive feedback)

## Typography
- **Display & Body Font**: Manrope (400, 500, 600, 700)
- **Icon Font**: Material Symbols Outlined (`20px`–`21px` in headers and navigation)

## Layout, Headers & Navigation Shell
- **Mobile Container**: `max-w-md mx-auto min-h-screen bg-background-main` (`390px` viewport)
- **Horizontal Screen Padding**: `px-5` (`20px`) across headers and main content sections
- **Top App Bar (`<header>`)**: `sticky top-0 z-40 bg-background-main/95 backdrop-blur-md flex justify-between items-center w-full px-5 h-16`
- **Floating Bottom Navigation (`<nav>`)**: `fixed bottom-4 left-1/2 -translate-x-1/2 w-[min(calc(100%-32px),358px)] h-[60px] rounded-[22px] bg-[#111111]/96 backdrop-blur-md border border-[#262626] z-50 px-1.5 grid-cols-6`
  - Active item: spans two grid tracks and shows its outline icon plus label inside `bg-[#222222]`, `text-[#F5F5F5]`, and a full capsule radius.
  - Inactive item: spans one grid track and shows a centered outline icon in `#A0A0A0`; no label is displayed.

## Shared Prototype Navigation

The web prototype uses one shared navigation renderer in `prototype-nav.js`. Every screen that contains the primary navigation loads this script from the repository root using `./prototype-nav.js`; individual screens must not define their own primary navigation behavior. The shared dock is centered against the viewport, uses a fixed 60px height and a six-track grid, and gives the selected tab two tracks so its icon and label fit without shifting the inactive items. Inactive items remain icon-only and centered. The selected tab is preserved while navigating into related feature screens. The five primary tabs are Home, Today, Projects, Calendar, and More.

The five primary screens also share the same 64px app-bar height, horizontal padding, brand/section typography, and action-button sizing. Secondary screens retain their own page-specific title and back-button content while following the same sticky app-bar surface treatment when applicable.

## Shapes & Elevation
- **Cards & Containers**: `bg-surface border border-border-subtle rounded-xl` (`12px` radius)
- **Primary Buttons**: `h-12 rounded-xl bg-text-primary text-background-main font-label-lg text-label-lg`
- **Secondary Outlined Buttons**: `h-12 rounded-xl bg-transparent border border-border-subtle text-text-primary font-label-lg text-label-lg`

## Do's and Don'ts
- **Do**: Keep all screens in pure monochrome (`#090909` background, `#191919` cards, `#F5F5F5` text, `Manrope` font) with consistent `px-5` gutters and `h-16` sticky headers.
- **Don't**: Use colored accents (purple, blue, slate), `Inter` font, or docked full-width `bottom-0` navigation bars.
