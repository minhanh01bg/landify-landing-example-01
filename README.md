# Landify Landing Page (Example 1)

Landing page theo thiết kế Landify, triển khai bằng Next.js App Router + Tailwind.

## Figma

Thiết kế gốc (Figma):
- [Figma file](https://www.figma.com/design/WwJenSqvGmmOt7w6NOIyNY/Landify---Landing-Page-UI-Kit-v2--Community-?node-id=0-1&t=R1OZW4t6t7yqK1ZZ-0)

## Yêu cầu

- Node.js 18+ (khuyến nghị 20+)
- npm / pnpm / yarn

## Chạy local

```bash
npm install
npm run dev
```

Mở `http://localhost:3000` để xem trang.

## Cấu trúc chính

- `app/page.tsx`: compose layout theo breakpoint
- `app/_sections/example01/Example01Desktop.tsx`: desktop layout
- `app/_sections/example01/Example01Tablet.tsx`: tablet layout
- `app/_sections/example01/Example01Mobile.tsx`: mobile layout (nếu có)
- `app/_sections/example01/shared.tsx`: shared primitives
- `app/_sections/example01/assets.ts`: map asset URLs

## Scripts

```bash
npm run dev     # chạy local
npm run build   # build production
npm run start   # chạy production
npm run test    # vitest
```
