# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Mobile**: Expo (React Native) at `artifacts/mobile/`

## Artifacts

- `artifacts/api-server` — Express REST API server
- `artifacts/mobile` — Expo React Native shopping app
- `artifacts/mockup-sandbox` — Design prototyping sandbox

## ShopApp (Mobile)

A full-featured shopping app built with Expo.

### Features
- Animated splash screen
- Auth flow (login + signup screens)
- Home screen with Netflix-style hero carousel + circular category pills
- Explore screen with search, sort, and grid/list view toggle
- Product detail screen with size/color selectors
- Cart screen with quantity controls and order summary
- Wishlist screen
- Checkout flow (3 steps: shipping → payment → order review → confirmation)
- User profile screen with stats and menu sections
- Bottom navigation (5 tabs: Home, Explore, Cart, Wishlist, Profile)
- Dark mode support

### Key Files
- `app/_layout.tsx` — Root layout with all providers (Auth, Cart, Wishlist)
- `app/splash.tsx` — Animated splash screen
- `app/auth/` — Login and signup screens
- `app/(tabs)/` — Tab screens (home, explore, cart, wishlist, profile)
- `app/product/[id].tsx` — Product detail screen
- `app/checkout.tsx` — 3-step checkout flow
- `context/` — AuthContext, CartContext, WishlistContext
- `data/products.ts` — Product catalog and categories
- `components/` — ProductCard, HeroBanner, CategoryPill, SectionHeader
- `constants/colors.ts` — Design tokens (light + dark)

### State
- Auth: persisted in AsyncStorage
- Cart: persisted in AsyncStorage
- Wishlist: persisted in AsyncStorage

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
